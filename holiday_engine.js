const fs = require('fs');

// ============================================================================
// HOLIDAY CALCULATION ENGINE - Multi-Organisation, Multi-Contract Support
// ============================================================================

class HolidayCalculationEngine {
  constructor(inputData) {
    this.bankHolidays = inputData.bankHolidays || [];
    this.christmasHolidays = inputData.christmasHolidays || [];
    this.employees = inputData.employees || [];
    this.workingDays = inputData.workingDays || [];
    this.contracts = inputData.contracts || [];
    this.bookedHolidays = inputData.bookedHolidays || [];
    this.holidayYearStart = new Date(inputData.holidayYearStart);
    this.holidayYearEnd = new Date(inputData.holidayYearEnd);
  }

  // Get all contracts for an employee in chronological order
  getEmployeeContracts(employeeId) {
    return this.contracts
      .filter(c => c.employeeId === employeeId)
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  }

  // Get working days for a specific contract (e.g., ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'])
  getContractWorkingDays(contractId) {
    const workingDay = this.workingDays.find(w => w.contractId === contractId);
    return workingDay ? workingDay.workingDays : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  }

  // Check if a given date is a working day for the contract
  isWorkingDay(date, workingDaysList) {
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = dayNames[dayOfWeek];
    return workingDaysList.includes(dayName);
  }

  // Check if date is a bank holiday
  isBankHoliday(date) {
    return this.bankHolidays.some(bh => {
      const bhDate = new Date(bh.date);
      return bhDate.toDateString() === date.toDateString();
    });
  }

  // Check if date is Christmas holiday
  isChristmasHoliday(date) {
    return this.christmasHolidays.some(ch => {
      const chDate = new Date(ch.date);
      return chDate.toDateString() === date.toDateString();
    });
  }

  // Calculate working days in a period (excluding non-working days, bank holidays, and Christmas holidays)
  calculateWorkingDays(startDate, endDate, workingDaysList) {
    let workingDays = 0;
    const current = new Date(startDate);
    
    while (current <= endDate) {
      const isWorking = this.isWorkingDay(current, workingDaysList);
      const isBankHol = this.isBankHoliday(current);
      const isChristmas = this.isChristmasHoliday(current);

      if (isWorking && !isBankHol && !isChristmas) {
        workingDays++;
      }
      current.setDate(current.getDate() + 1);
    }
    
    return workingDays;
  }

  // Get bank holidays in a date range (excluding those on non-working days)
  getBankHolidaysInRange(startDate, endDate, workingDaysList) {
    return this.bankHolidays.filter(bh => {
      const bhDate = new Date(bh.date);
      const isInRange = bhDate >= startDate && bhDate <= endDate;
      const isWorkingDay = this.isWorkingDay(bhDate, workingDaysList);
      return isInRange && isWorkingDay;
    });
  }

  // Get Christmas holidays in a date range (excluding those on non-working days)
  getChristmasHolidaysInRange(startDate, endDate, workingDaysList) {
    return this.christmasHolidays.filter(ch => {
      const chDate = new Date(ch.date);
      const isInRange = chDate >= startDate && chDate <= endDate;
      const isWorkingDay = this.isWorkingDay(chDate, workingDaysList);
      return isInRange && isWorkingDay;
    });
  }

  // Calculate entitlement for a specific contract period
  calculateContractEntitlement(contract, allBankHolidays, allChristmasHolidays) {
    const contractStart = new Date(contract.startDate);
    const contractEnd = contract.endDate ? new Date(contract.endDate) : new Date(this.holidayYearEnd);
    const workingDaysList = this.getContractWorkingDays(contract.contractId);
    
    const bankHolidaysInRange = this.getBankHolidaysInRange(contractStart, contractEnd, workingDaysList);
    const christmasHolidaysInRange = this.getChristmasHolidaysInRange(contractStart, contractEnd, workingDaysList);

    // Total 36 days: 28 statutory + 8 bank holidays (but we count them separately)
    // Actually: 28 statutory discretionary + 8 bank holidays = 36 total
    // Christmas holidays (3 days) are typically part of bank holidays or separate
    
    const yearStart = new Date(this.holidayYearStart);
    const yearEnd = new Date(this.holidayYearEnd);
    
    const totalWorkingDaysInYear = this.calculateWorkingDays(yearStart, yearEnd, workingDaysList);
    const workingDaysInContract = this.calculateWorkingDays(contractStart, contractEnd, workingDaysList);
    
    // Base entitlement: 36 days for full year
    const annualEntitlement = 36;
    const proRataEntitlement = (workingDaysInContract / totalWorkingDaysInYear) * annualEntitlement;

    // Breakdown
    const bankHolidaysCount = bankHolidaysInRange.length;
    const christmasHolidaysCount = christmasHolidaysInRange.length;
    const discretionaryHolidays = Math.max(0, proRataEntitlement - bankHolidaysCount - christmasHolidaysCount);

    return {
      contractId: contract.contractId,
      period: `${contractStart.toISOString().split('T')[0]} to ${contractEnd.toISOString().split('T')[0]}`,
      workingDays: workingDaysList,
      totalEntitlement: parseFloat(proRataEntitlement.toFixed(2)),
      bankHolidaysCount,
      christmasHolidaysCount,
      discretionaryHolidays: parseFloat(discretionaryHolidays.toFixed(2)),
      workingDaysInPeriod: workingDaysInContract
    };
  }

  // Get booked holidays for a specific contract period
  getBookedHolidaysInPeriod(employeeId, contractId, startDate, endDate) {
    return this.bookedHolidays.filter(bh => {
      const bookingDate = new Date(bh.date);
      return bh.employeeId === employeeId && 
             bh.contractId === contractId &&
             bookingDate >= startDate && 
             bookingDate <= endDate &&
             bh.status === 'approved';
    });
  }

  // Calculate total booked days (accounting for half days)
  calculateBookedDays(bookedHolidaysList) {
    return bookedHolidaysList.reduce((total, bh) => {
      if (bh.type === 'full_day') {
        return total + 1;
      } else if (bh.type === 'half_day_morning' || bh.type === 'half_day_evening') {
        return total + 0.5;
      }
      return total;
    }, 0);
  }

  // Main calculation method
  calculateEmployeeBalance(employeeId) {
    const contracts = this.getEmployeeContracts(employeeId);
    const allBankHolidays = this.bankHolidays;
    const allChristmasHolidays = this.christmasHolidays;
    
    if (contracts.length === 0) {
      return { error: 'No contracts found for employee', employeeId };
    }

    const employee = this.employees.find(e => e.employeeId === employeeId);
    const contractBreakdown = [];
    let carryForwardFromPrevious = 0;
    let totalBookedAcrossAllContracts = 0;
    let totalEntitlementAcrossAll = 0;

    contracts.forEach((contract, index) => {
      const entitlement = this.calculateContractEntitlement(contract, allBankHolidays, allChristmasHolidays);
      totalEntitlementAcrossAll += entitlement.totalEntitlement;

      const bookedHolidays = this.getBookedHolidaysInPeriod(
        employeeId,
        contract.contractId,
        new Date(contract.startDate),
        contract.endDate ? new Date(contract.endDate) : new Date(this.holidayYearEnd)
      );
      
      const bookedDays = this.calculateBookedDays(bookedHolidays);
      totalBookedAcrossAllContracts += bookedDays;

      const totalAvailable = entitlement.totalEntitlement + carryForwardFromPrevious;
      const balanceAtEndOfContract = Math.max(0, totalAvailable - bookedDays);

      contractBreakdown.push({
        sequenceNumber: index + 1,
        contract: contract,
        entitlement: entitlement,
        bookedHolidays: {
          count: bookedHolidays.length,
          bookedDays,
          details: bookedHolidays
        },
        carryForwardFromPrevious: parseFloat(carryForwardFromPrevious.toFixed(2)),
        totalAvailable: parseFloat(totalAvailable.toFixed(2)),
        usedDays: parseFloat(bookedDays.toFixed(2)),
        balanceAtEndOfContract: parseFloat(balanceAtEndOfContract.toFixed(2))
      });

      carryForwardFromPrevious = balanceAtEndOfContract;
    });

    const finalBalance = carryForwardFromPrevious;

    return {
      employeeDetails: employee,
      holidayYear: `${this.holidayYearStart.toISOString().split('T')[0]} to ${this.holidayYearEnd.toISOString().split('T')[0]}`,
      summary: {
        totalEntitlementAcrossAllContracts: parseFloat(totalEntitlementAcrossAll.toFixed(2)),
        totalBankHolidaysAvailable: allBankHolidays.length,
        totalChristmasHolidaysAvailable: allChristmasHolidays.length,
        totalDiscretionaryHolidays: parseFloat(
          contractBreakdown.reduce((sum, c) => sum + c.entitlement.discretionaryHolidays, 0).toFixed(2)
        ),
        totalBookedDays: parseFloat(totalBookedAcrossAllContracts.toFixed(2)),
        currentBalance: parseFloat(finalBalance.toFixed(2))
      },
      contractBreakdown,
      bankHolidaysInYear: allBankHolidays,
      christmasHolidaysInYear: allChristmasHolidays,
      generatedAt: new Date().toISOString()
    };
  }

  // Batch process all employees
  calculateAllEmployees() {
    return this.employees.map(emp => this.calculateEmployeeBalance(emp.employeeId));
  }
}

// ============================================================================
// DUMMY DATA
// ============================================================================

const dummyInputData = {
  holidayYearStart: "2024-12-01",
  holidayYearEnd: "2025-11-30",
  
  bankHolidays: [
    { id: "bh_001", name: "New Year's Day", date: "2025-01-01" },
    { id: "bh_002", name: "Good Friday", date: "2025-04-18" },
    { id: "bh_003", name: "Easter Monday", date: "2025-04-21" },
    { id: "bh_004", name: "Early May Bank Holiday", date: "2025-05-05" },
    { id: "bh_005", name: "Spring Bank Holiday", date: "2025-05-26" },
    { id: "bh_006", name: "Summer Bank Holiday", date: "2025-08-25" },
    { id: "bh_007", name: "Bank Holiday", date: "2024-12-25" },
    { id: "bh_008", name: "Bank Holiday", date: "2024-12-26" }
  ],

  christmasHolidays: [
    { id: "ch_001", name: "Christmas Day", date: "2024-12-25" },
    { id: "ch_002", name: "Boxing Day", date: "2024-12-26" },
    { id: "ch_003", name: "New Year's Day", date: "2025-01-01" }
  ],

  employees: [
    { employeeId: "EMP001", name: "John Smith", email: "john.smith@company.com", subOrg: "Sub Org A" },
    { employeeId: "EMP002", name: "Sarah Johnson", email: "sarah.johnson@company.com", subOrg: "Sub Org B" },
    { employeeId: "EMP003", name: "Michael Brown", email: "michael.brown@company.com", subOrg: "Sub Org A" }
  ],

  workingDays: [
    { contractId: "CONT001", workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
    { contractId: "CONT002", workingDays: ["Monday", "Wednesday", "Friday"] },
    { contractId: "CONT003", workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
    { contractId: "CONT004", workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
    { contractId: "CONT005", workingDays: ["Tuesday", "Wednesday", "Thursday"] }
  ],

  contracts: [
    {
      contractId: "CONT001",
      employeeId: "EMP001",
      subOrgId: "ORG_A",
      startDate: "2024-12-01",
      endDate: "2025-03-31",
      type: "Full Time",
      lineManager: "Manager A"
    },
    {
      contractId: "CONT002",
      employeeId: "EMP001",
      subOrgId: "ORG_B",
      startDate: "2025-04-01",
      endDate: "2025-09-30",
      type: "Part Time",
      lineManager: "Manager B"
    },
    {
      contractId: "CONT003",
      employeeId: "EMP001",
      subOrgId: "ORG_C",
      startDate: "2025-10-01",
      endDate: null,
      type: "Full Time",
      lineManager: "Manager C"
    },
    {
      contractId: "CONT004",
      employeeId: "EMP002",
      subOrgId: "ORG_A",
      startDate: "2024-12-01",
      endDate: null,
      type: "Full Time",
      lineManager: "Manager A"
    },
    {
      contractId: "CONT005",
      employeeId: "EMP003",
      subOrgId: "ORG_A",
      startDate: "2024-12-01",
      endDate: null,
      type: "Part Time (3 days)",
      lineManager: "Manager A"
    }
  ],

  bookedHolidays: [
    { id: "book_001", employeeId: "EMP001", contractId: "CONT001", date: "2025-01-15", type: "full_day", status: "approved", reason: "Personal" },
    { id: "book_002", employeeId: "EMP001", contractId: "CONT001", date: "2025-02-10", type: "full_day", status: "approved", reason: "Family Time" },
    { id: "book_003", employeeId: "EMP001", contractId: "CONT001", date: "2025-02-20", type: "half_day_morning", status: "approved", reason: "Medical" },
    { id: "book_004", employeeId: "EMP001", contractId: "CONT002", date: "2025-05-15", type: "full_day", status: "approved", reason: "Vacation" },
    { id: "book_005", employeeId: "EMP001", contractId: "CONT003", date: "2025-10-20", type: "full_day", status: "approved", reason: "Holiday" },
    { id: "book_006", employeeId: "EMP001", contractId: "CONT003", date: "2025-11-10", type: "full_day", status: "approved", reason: "Personal" },
    { id: "book_007", employeeId: "EMP002", contractId: "CONT004", date: "2025-01-20", type: "full_day", status: "approved", reason: "Holiday" },
    { id: "book_008", employeeId: "EMP002", contractId: "CONT004", date: "2025-03-15", type: "half_day_evening", status: "approved", reason: "Appointment" },
    { id: "book_009", employeeId: "EMP003", contractId: "CONT005", date: "2025-02-05", type: "full_day", status: "approved", reason: "Holiday" },
    { id: "book_010", employeeId: "EMP003", contractId: "CONT005", date: "2025-07-15", type: "full_day", status: "approved", reason: "Vacation" }
  ]
};

// ============================================================================
// EXECUTION
// ============================================================================

const engine = new HolidayCalculationEngine(dummyInputData);
const results = engine.calculateAllEmployees();

// Pretty print results
console.log(JSON.stringify(results, null, 2));

// Optional: Save to file
fs.writeFileSync('holiday_calculation_output.json', JSON.stringify(results, null, 2));
console.log('\n✅ Results saved to holiday_calculation_output.json');

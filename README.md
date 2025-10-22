# 🧮 Holiday Calculation Engine
**Multi-Organisation, Multi-Contract Holiday Entitlement Calculator**

---

## 📘 Overview

The **Holiday Calculation Engine** is a Node.js console-based tool that calculates employee holiday entitlements across multiple organisations, contracts, and working patterns.

It supports real-world HR scenarios such as:
- Employees with multiple contracts in the same holiday year.
- Variable working days (full-time, part-time, 3-day week, etc.).
- Bank holidays, Christmas holidays, and discretionary leave.
- Carry-forward balances across contracts.
- Approved booked holidays (full-day and half-day).

---

## 🏗️ Project Structure

```

holiday-calculation-engine/
│
├── holiday_engine.js                 # Main engine class and execution file
├── holiday_calculation_output.json   # Auto-generated output (after running)
└── README.md                         # Project documentation

````

---

## ⚙️ Requirements

- Node.js **v16+**
- No external dependencies required (uses built-in `fs` module)

---

## 🚀 Run the Engine

### 1️⃣ Clone or Copy the Repository
```bash
git clone https://github.com/yourusername/holiday-calculation-engine.git
cd holiday-calculation-engine
````

### 2️⃣ Execute the Script

```bash
node holiday_engine.js
```

### 3️⃣ Output

* Results are printed in the console (formatted JSON)
* Results are also saved to:

  ```
  holiday_calculation_output.json
  ```

---

## 📊 Output Example

Each employee’s calculation result looks like this:

```json
{
  "employeeDetails": {
    "employeeId": "EMP001",
    "name": "John Smith",
    "email": "john.smith@company.com",
    "subOrg": "Sub Org A"
  },
  "holidayYear": "2024-12-01 to 2025-11-30",
  "summary": {
    "totalEntitlementAcrossAllContracts": 36,
    "totalBankHolidaysAvailable": 8,
    "totalChristmasHolidaysAvailable": 3,
    "totalDiscretionaryHolidays": 25,
    "totalBookedDays": 4.5,
    "currentBalance": 20.5
  },
  "contractBreakdown": [
    {
      "sequenceNumber": 1,
      "contract": {
        "contractId": "CONT001",
        "startDate": "2024-12-01",
        "endDate": "2025-03-31",
        "type": "Full Time"
      },
      "entitlement": {
        "totalEntitlement": 12,
        "bankHolidaysCount": 2,
        "christmasHolidaysCount": 2,
        "discretionaryHolidays": 8
      },
      "bookedHolidays": {
        "count": 3,
        "bookedDays": 2.5
      },
      "carryForwardFromPrevious": 0,
      "totalAvailable": 12,
      "balanceAtEndOfContract": 9.5
    }
  ],
  "generatedAt": "2025-10-22T12:00:00Z"
}
```

---

# 🧾 Employee Holiday Summary Report (2024-12-01 → 2025-11-30)

Generated: **2025-10-22T14:29:48Z**

---

## 👤 Employee: John Smith (`EMP001`)
**Email:** john.smith@company.com  
**Sub-Org:** Sub Org A  

### 🗓️ Holiday Year
**2024-12-01 → 2025-11-30**

### 📊 Summary
| Metric | Value |
|--------|--------|
| Total Entitlement (All Contracts) | 35.64 |
| Bank Holidays Available | 8 |
| Christmas Holidays Available | 3 |
| Discretionary Holidays | 24.64 |
| Total Booked Days | 5.5 |
| Current Balance | 30.14 |

---

### 🔹 Contract Breakdown

#### 1️⃣ Contract: `CONT001`
| Field | Details |
|--------|----------|
| Type | Full Time |
| Sub-Org ID | ORG_A |
| Period | 2024-12-01 → 2025-03-31 |
| Line Manager | Manager A |
| Working Days | Monday–Friday |
| Total Entitlement | 11.86 |
| Bank Holidays | 3 |
| Christmas Holidays | 3 |
| Discretionary Holidays | 5.86 |
| Working Days in Period | 83 |
| Booked Days | 2.5 |
| Carry Forward | 0 |
| Total Available | 11.86 |
| Used | 2.5 |
| Balance | 9.36 |

**📅 Booked Holidays:**
| ID | Date | Type | Status | Reason |
|----|------|------|---------|--------|
| book_001 | 2025-01-15 | full_day | approved | Personal |
| book_002 | 2025-02-10 | full_day | approved | Family Time |
| book_003 | 2025-02-20 | half_day_morning | approved | Medical |

---

#### 2️⃣ Contract: `CONT002`
| Field | Details |
|--------|----------|
| Type | Part Time |
| Sub-Org ID | ORG_B |
| Period | 2025-04-01 → 2025-09-30 |
| Line Manager | Manager B |
| Working Days | Monday, Wednesday, Friday |
| Total Entitlement | 17.64 |
| Bank Holidays | 5 |
| Discretionary | 12.64 |
| Carry Forward | 9.36 |
| Total Available | 27 |
| Used | 1 |
| Balance | 26 |

**📅 Booked Holidays:**
| ID | Date | Type | Status | Reason |
|----|------|------|---------|--------|
| book_004 | 2025-05-15 | full_day | approved | Vacation |

---

#### 3️⃣ Contract: `CONT003`
| Field | Details |
|--------|----------|
| Type | Full Time |
| Sub-Org ID | ORG_C |
| Period | 2025-10-01 → 2025-11-30 |
| Line Manager | Manager C |
| Working Days | Monday–Friday |
| Total Entitlement | 6.14 |
| Carry Forward | 26 |
| Total Available | 32.14 |
| Used | 2 |
| Balance | 30.14 |

**📅 Booked Holidays:**
| ID | Date | Type | Status | Reason |
|----|------|------|---------|--------|
| book_005 | 2025-10-20 | full_day | approved | Holiday |
| book_006 | 2025-11-10 | full_day | approved | Personal |

---

### 🏦 Bank Holidays
| Date | Name |
|------|------|
| 2025-01-01 | New Year’s Day |
| 2025-04-18 | Good Friday |
| 2025-04-21 | Easter Monday |
| 2025-05-05 | Early May Bank Holiday |
| 2025-05-26 | Spring Bank Holiday |
| 2025-08-25 | Summer Bank Holiday |
| 2024-12-25 | Bank Holiday |
| 2024-12-26 | Bank Holiday |

### 🎄 Christmas Holidays
| Date | Name |
|------|------|
| 2024-12-25 | Christmas Day |
| 2024-12-26 | Boxing Day |
| 2025-01-01 | New Year’s Day |

---

## 👤 Employee: Sarah Johnson (`EMP002`)
**Email:** sarah.johnson@company.com  
**Sub-Org:** Sub Org B  

### 📊 Summary
| Metric | Value |
|--------|--------|
| Total Entitlement | 36 |
| Bank Holidays | 8 |
| Christmas Holidays | 3 |
| Discretionary | 25 |
| Booked Days | 1.5 |
| Balance | 34.5 |

---

#### 1️⃣ Contract: `CONT004`
| Field | Details |
|--------|----------|
| Type | Full Time |
| Period | 2024-12-01 → 2025-11-30 |
| Working Days | Monday–Friday |
| Total Entitlement | 36 |
| Bank Holidays | 8 |
| Christmas Holidays | 3 |
| Discretionary | 25 |
| Used | 1.5 |
| Balance | 34.5 |

**📅 Booked Holidays:**
| ID | Date | Type | Status | Reason |
|----|------|------|---------|--------|
| book_007 | 2025-01-20 | full_day | approved | Holiday |
| book_008 | 2025-03-15 | half_day_evening | approved | Appointment |

---

### 🏦 Bank Holidays
(Same as above)

### 🎄 Christmas Holidays
(Same as above)

---

## 👤 Employee: Michael Brown (`EMP003`)
**Email:** michael.brown@company.com  
**Sub-Org:** Sub Org A  

### 📊 Summary
| Metric | Value |
|--------|--------|
| Total Entitlement | 36 |
| Bank Holidays | 8 |
| Christmas Holidays | 3 |
| Discretionary | 30 |
| Booked Days | 2 |
| Balance | 34 |

---

#### 1️⃣ Contract: `CONT005`
| Field | Details |
|--------|----------|
| Type | Part Time (3 days) |
| Period | 2024-12-01 → 2025-11-30 |
| Working Days | Tuesday, Wednesday, Thursday |
| Total Entitlement | 36 |
| Bank Holidays | 3 |
| Christmas Holidays | 3 |
| Discretionary | 30 |
| Used | 2 |
| Balance | 34 |

**📅 Booked Holidays:**
| ID | Date | Type | Status | Reason |
|----|------|------|---------|--------|
| book_009 | 2025-02-05 | full_day | approved | Holiday |
| book_010 | 2025-07-15 | full_day | approved | Vacation |

---

### 🏦 Bank Holidays
(Same as above)

### 🎄 Christmas Holidays
(Same as above)

---


## 🧠 Core Components

### 🔹 `HolidayCalculationEngine` Class

Handles all calculation logic.
Methods include:

| Method                                                                  | Description                                                          |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `getEmployeeContracts(employeeId)`                                      | Retrieves all contracts for an employee, sorted chronologically.     |
| `getContractWorkingDays(contractId)`                                    | Returns working days for a given contract.                           |
| `isWorkingDay(date, workingDaysList)`                                   | Checks if a specific date is a working day.                          |
| `isBankHoliday(date)`                                                   | Checks if a date is a bank holiday.                                  |
| `isChristmasHoliday(date)`                                              | Checks if a date is a Christmas holiday.                             |
| `calculateWorkingDays(startDate, endDate, workingDaysList)`             | Counts working days between two dates.                               |
| `getBankHolidaysInRange(startDate, endDate, workingDaysList)`           | Returns bank holidays within a range that fall on working days.      |
| `getChristmasHolidaysInRange(startDate, endDate, workingDaysList)`      | Returns Christmas holidays within a range that fall on working days. |
| `calculateContractEntitlement(contract)`                                | Calculates pro-rata entitlement for a contract.                      |
| `getBookedHolidaysInPeriod(employeeId, contractId, startDate, endDate)` | Gets all approved booked holidays for a contract period.             |
| `calculateBookedDays(bookedHolidaysList)`                               | Calculates total booked days (accounting for half-days).             |
| `calculateEmployeeBalance(employeeId)`                                  | Returns a complete holiday summary for a single employee.            |
| `calculateAllEmployees()`                                               | Batch-processes all employees and generates a JSON result.           |

---

## 🧮 Entitlement Logic

* **Full-Year Entitlement:** 36 days total (28 statutory + 8 bank holidays)
* **Christmas Holidays:** Typically overlap with bank holidays (counted separately)
* **Pro-Rata Formula:**

  ```
  entitlement = (workingDaysInContract / totalWorkingDaysInYear) * 36
  ```
* **Discretionary Days:**

  ```
  discretionary = entitlement - bankHolidays - christmasHolidays
  ```
* **Carry Forward:**
  Each contract’s remaining balance is carried into the next contract period.

---

## 🧱 Dummy Data

The file includes dummy data for:

* **Bank holidays**
* **Christmas holidays**
* **Employees**
* **Contracts (multi-organisation)**
* **Working days (custom per contract)**
* **Booked holidays**

This allows quick testing without an external database.

---

## 💾 Output File

After running, the script saves:

```
holiday_calculation_output.json
```

This file includes:

* Employee-level summaries
* Contract breakdowns
* Bank and Christmas holiday lists
* Final carry-forward balance
* Timestamp of generation

---

## 🧰 Example Use Cases

* HR automation systems
* Payroll and entitlement reporting
* Contract-based workforce management
* Part-time entitlement calculation
* Year-end holiday carry-forward summaries

---

## 🧑‍💻 Author

**Developed by:** Md Sharif Alam
**Role:** Software Engineer
**Version:** 1.0.0
**Date:** October 2025

---

---

```
```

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

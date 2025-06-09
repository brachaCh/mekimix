# 📊 Mekimi Dashboards – API Endpoints

תיעוד נקודות הקצה של מערכת הדשבורדים לעובדים, מנטורים ומנהלים.

---

## 🟦 Mentor Dashboard

### `GET /api/dashboard/mentor/{mentorId}`  
**תיאור:** מחזיר את כל המידע הדרוש לדשבורד של מנטור מסוים.

**Response לדוגמה:**
```json
{
  "income_vs_expenses": [
    { "month": "2025-01", "income": 8000, "expenses": 7500 },
    { "month": "2025-02", "income": 7800, "expenses": 8200 }
  ],
  "families": [
    { "id": 1, "name": "כהן", "status": "OK" },
    { "id": 2, "name": "לוי", "status": "Needs Attention" }
  ],
  "open_tasks": [
    { "task": "לקבוע פגישה עם משפחת לוי", "due_date": "2025-06-12" }
  ]
}

/GET /api/dashboard/admin
תיאור: מחזיר מידע כללי למנהל המערכת: ממוצעי הוצאות, מספר מפגשים, התראות מערכת וכו'.
{
  "average_family_spending": 6500,
  "meetings_count_by_region": {
    "צפון": 34,
    "מרכז": 56,
    "דרום": 21
  },
  "alerts": [
    "חובות חריגים במשפחת רוזן",
    "אין נתוני תקציב למשפחת פרץ"
  ]
}


GET /api/stats/spending-categories?familyId=1
תיאור: מחזיר קטגוריות הוצאות למשפחה (גרף עוגה)

{
  "categories": [
    { "name": "דיור", "amount": 3000 },
    { "name": "מזון", "amount": 1500 },
    { "name": "חינוך", "amount": 500 }
  ]
}

GET /api/reports?from=2025-01-01&to=2025-06-01&mentorId=3
תיאור: מחזיר טבלת נתונים מלאה לדוח ייצוא לאקסל.

[
  {
    "family": "כהן",
    "meetings": 4,
    "total_income": 42000,
    "total_expenses": 39500
  },
  {
    "family": "לוי",
    "meetings": 2,
    "total_income": 30000,
    "total_expenses": 31000
  }
]

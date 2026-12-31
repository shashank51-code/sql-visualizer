/* Topics data for Learn & Practice. Hidden test data is NOT here; see hidden-data.js (loaded only on Check). */
(function (global) {
  var topics = [
  {
    "id": "operators",
    "definition": "Operators compare values or combine tests. A WHERE clause keeps each row whose test is true.",
    "mistake": "Use IS NULL to find missing values. Comparing a column to NULL with = gives an unknown answer.",
    "title": "Operators",
    "description": "Compare, filter and combine conditions",
    "totalCoding": 9,
    "lessons": [
      {
        "title": "Operators",
        "description": "Operators test values. SQL keeps a row only when the test is true. Pick one operator card below to learn it.",
        "explanationPoints": [
          "Each card shows one operator.",
          "Each card has one SQL example.",
          "Open a card, read it, then try the query in playground."
        ],
        "whereToUse": "Use operators in WHERE, HAVING, CASE WHEN and JOIN ON.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa >= 3.5 AND city != 'Leeds'\nORDER BY gpa DESC;",
        "exampleNote": "This example uses two operators together: >= and != with AND."
      }
    ],
    "items": [
      {
        "id": "eq",
        "title": "= (Equal)",
        "short": "Check if two values are the same.",
        "explanation": "= checks if a value is equal to another value. If they are the same, SQL keeps the row.",
        "whereToUse": "Use = when you want one exact value. Example: one city, one id, one name.",
        "exampleQuery": "SELECT name, city\nFROM students\nWHERE city = 'Bristol';",
        "exampleNote": "This query keeps only students from Bristol."
      },
      {
        "id": "gte",
        "title": ">= (Greater than or equal)",
        "short": "Check if a number is the same or bigger.",
        "explanation": ">= keeps rows where the value is greater than or equal to the number you give.",
        "whereToUse": "Use >= for marks, age, price, GPA, or any minimum value.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa >= 3.5;",
        "exampleNote": "This query keeps students with GPA 3.5 or more."
      },
      {
        "id": "neq",
        "title": "!= (Not equal)",
        "short": "Check if two values are different.",
        "explanation": "!= keeps rows when the value is not the same as the value you give.",
        "whereToUse": "Use != when you want to remove one value from the result.",
        "exampleQuery": "SELECT name, city\nFROM students\nWHERE city != 'Leeds';",
        "exampleNote": "This query keeps students who are not from Leeds."
      },
      {
        "id": "and",
        "title": "AND",
        "short": "All conditions must be true.",
        "explanation": "AND joins two tests. SQL keeps the row only when both tests are true.",
        "whereToUse": "Use AND when you need more than one filter at the same time.",
        "exampleQuery": "SELECT name, city, gpa\nFROM students\nWHERE city = 'Bristol' AND gpa >= 3.5;",
        "exampleNote": "This query keeps students who are from Bristol and also have GPA 3.5 or more."
      },
      {
        "id": "or",
        "title": "OR",
        "short": "At least one condition must be true.",
        "explanation": "OR joins two tests. SQL keeps the row when any one test is true.",
        "whereToUse": "Use OR when more than one value is acceptable.",
        "exampleQuery": "SELECT name, city\nFROM students\nWHERE city = 'Bristol' OR city = 'York';",
        "exampleNote": "This query keeps students from Bristol or York."
      },
      {
        "id": "between",
        "title": "BETWEEN",
        "short": "Check a value inside a range.",
        "explanation": "BETWEEN checks if a value is inside a range. It includes the start and end values.",
        "whereToUse": "Use BETWEEN for ranges like GPA 3.0 to 3.8, age 18 to 25, or dates.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa BETWEEN 3.0 AND 3.8;",
        "exampleNote": "This query keeps students whose GPA is from 3.0 to 3.8, including both."
      },
      {
        "id": "in",
        "title": "IN",
        "short": "Check if a value is in a list.",
        "explanation": "IN checks a value against a list. SQL keeps the row when the value matches any item in the list.",
        "whereToUse": "Use IN when you have many exact values. It is cleaner than many OR conditions.",
        "exampleQuery": "SELECT name, city\nFROM students\nWHERE city IN ('Bristol', 'York');",
        "exampleNote": "This query keeps students from Bristol or York."
      },
      {
        "id": "like",
        "title": "LIKE",
        "short": "Check a text pattern.",
        "explanation": "LIKE checks text pattern. % means any number of characters. 'A%' means text that starts with A.",
        "whereToUse": "Use LIKE when you do not know the full text. Example: names starting with A, emails ending with gmail.com.",
        "exampleQuery": "SELECT name\nFROM students\nWHERE name LIKE 'A%';",
        "exampleNote": "This query keeps names that start with A."
      },
      {
        "id": "is-null",
        "title": "IS NULL",
        "short": "Check missing value.",
        "explanation": "NULL means no value. SQL cannot compare NULL with =. Use IS NULL to find missing values.",
        "whereToUse": "Use IS NULL when a column can be empty, like phone number, grade, or email.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa IS NULL;",
        "exampleNote": "This query looks for students with no GPA value. If no row comes, it means every student has a GPA."
      }
    ],
    "practiceQuestions": [
      {
        "title": "584. Find Customer Referee",
        "lc": "LeetCode 584",
        "difficulty": "Easy",
        "task": "Find the names of customers whose referee_id is not 2, plus customers whose referee_id is NULL. Show only name.",
        "hint": "Look at referee_id. Which customers have a different referee, and which have no referee recorded?",
        "moreHint": "When referee_id is NULL, referee_id <> 2 evaluates to UNKNOWN. WHERE keeps only TRUE rows. Use IS NULL to test for a missing value and OR to include either group.",
        "check": "SELECT name FROM customer WHERE referee_id IS NULL OR referee_id != 2;",
        "tables": [
          "customer"
        ],
        "visible": {
          "customer": {
            "cols": [
              "id",
              "name",
              "referee_id"
            ],
            "rows": [
              [
                1,
                "Will",
                null
              ],
              [
                2,
                "Jane",
                null
              ],
              [
                3,
                "Alex",
                2
              ],
              [
                4,
                "Bill",
                null
              ],
              [
                5,
                "Zack",
                1
              ],
              [
                6,
                "Mark",
                2
              ]
            ]
          }
        },
        "hiddenKey": "operators-584",
        "section": "WHERE & operators"
      },
      {
        "title": "1527. Patients With a Condition",
        "lc": "LeetCode 1527",
        "difficulty": "Easy",
        "task": "Find patient_id, patient_name and conditions for patients whose conditions start with DIAB1. Show all three columns.",
        "hint": "LIKE 'DIAB1%'. The % means any text after DIAB1.",
        "check": "SELECT patient_id, patient_name, conditions FROM patients WHERE conditions LIKE 'DIAB1%';",
        "tables": [
          "patients"
        ],
        "visible": {
          "patients": {
            "cols": [
              "patient_id",
              "patient_name",
              "conditions"
            ],
            "rows": [
              [
                1,
                "Daniel",
                "YFEVCOUGH"
              ],
              [
                2,
                "Alice",
                "SUPTYPE"
              ],
              [
                3,
                "Bob",
                "DIAB100"
              ],
              [
                4,
                "George",
                "ACNE"
              ],
              [
                5,
                "Alain",
                "DIAB1001"
              ]
            ]
          }
        },
        "hiddenKey": "operators-1527",
        "section": "String functions"
      },
      {
        "title": "627. Swap Salary",
        "lc": "LeetCode 627",
        "difficulty": "Easy",
        "task": "All salaries are in the salary table. Swap every 'f' to 'm' and every 'm' to 'f'. Show id, name, sex and salary.",
        "hint": "Use CASE WHEN sex = 'f' THEN 'm' ELSE 'f' END. One CASE does the swap for both values.",
        "check": "SELECT id, name, CASE WHEN sex = 'f' THEN 'm' ELSE 'f' END AS sex, salary FROM salary;",
        "tables": [
          "salary"
        ],
        "visible": {
          "salary": {
            "cols": [
              "id",
              "name",
              "sex",
              "salary"
            ],
            "rows": [
              [
                1,
                "A",
                "m",
                2500
              ],
              [
                2,
                "B",
                "f",
                1500
              ],
              [
                3,
                "C",
                "m",
                5500
              ],
              [
                4,
                "D",
                "f",
                500
              ]
            ]
          }
        },
        "hiddenKey": "operators-627",
        "section": "CASE logic"
      },
      {
        "title": "595. Big Countries",
        "lc": "LeetCode 595",
        "difficulty": "Easy",
        "task": "A country is big if its area is at least 3,000,000 km2, or population is at least 25,000,000. Show name, population and area for big countries.",
        "hint": "Use OR: area >= 3000000 OR population >= 25000000.",
        "check": "SELECT name, population, area FROM world WHERE area >= 3000000 OR population >= 25000000;",
        "tables": [
          "world"
        ],
        "visible": {
          "world": {
            "cols": [
              "name",
              "continent",
              "area",
              "population",
              "gdp"
            ],
            "rows": [
              [
                "Afghanistan",
                "Asia",
                652230,
                25500100,
                203430000000
              ],
              [
                "Albania",
                "Europe",
                28748,
                2837743,
                12960000000
              ],
              [
                "Algeria",
                "Africa",
                2381741,
                37100000,
                188681000000
              ],
              [
                "Andorra",
                "Europe",
                468,
                77265,
                32141200000
              ],
              [
                "Angola",
                "Africa",
                1246700,
                20609294,
                124523000000
              ],
              [
                "Argentina",
                "South America",
                2780400,
                43131987,
                459200000000
              ]
            ]
          }
        },
        "hiddenKey": "operators-595",
        "section": "Aggregates"
      },
      {
        "title": "Between Range (BETWEEN)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show product names whose price is between 10 and 50 inclusive. Show only name. Use BETWEEN.",
        "hint": "WHERE price BETWEEN 10 AND 50.",
        "check": "SELECT name FROM rangeprods WHERE price BETWEEN 10 AND 50;",
        "tables": [
          "rangeprods"
        ],
        "visible": {
          "rangeprods": {
            "cols": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                1,
                "Pen",
                5
              ],
              [
                2,
                "Bag",
                30
              ],
              [
                3,
                "Laptop",
                900
              ],
              [
                4,
                "Book",
                50
              ]
            ]
          }
        },
        "hiddenKey": "operators-between1",
        "section": "WHERE & operators"
      },
      {
        "title": "620. Not Boring Movies (BETWEEN)",
        "lc": "LeetCode 620",
        "difficulty": "Easy",
        "task": "Find movies whose id is odd, whose description is not 'boring', and whose rating is at least 3. Order by rating descending. Show id, movie, description and rating.",
        "hint": "id % 2 = 1 for odd. This engine: use id IN list pattern â€” write id = 1 OR id = 3 ... is hard. Use: description != 'boring' AND rating >= 3 AND (id - (id/2)*2) > 0. Simpler: MOD is not supported, so list odd ids from the table you see.",
        "check": "SELECT id, movie, description, rating FROM cinema2 WHERE description != 'boring' AND rating >= 3 AND id IN (1, 3, 5, 7, 9) ORDER BY rating DESC;",
        "tables": [
          "cinema2"
        ],
        "visible": {
          "cinema2": {
            "cols": [
              "id",
              "movie",
              "description",
              "rating"
            ],
            "rows": [
              [
                1,
                "War",
                "great 3D",
                8.9
              ],
              [
                2,
                "Science",
                "amazing",
                "null"
              ],
              [
                3,
                "Irish",
                "boring",
                7.2
              ],
              [
                4,
                "Ice song",
                "Fantastic",
                8.6
              ],
              [
                5,
                "House card",
                "Interesting",
                9.1
              ]
            ]
          }
        },
        "hiddenKey": "operators-620",
        "section": "WHERE & operators"
      },
      {
        "title": "Users With Role (IN)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show names of users whose role is 'admin' or 'mod'. Show only name.",
        "hint": "Use IN: role IN ('admin', 'mod').",
        "check": "SELECT name FROM appusers WHERE role IN ('admin', 'mod');",
        "tables": [
          "appusers"
        ],
        "visible": {
          "appusers": {
            "cols": [
              "id",
              "name",
              "role"
            ],
            "rows": [
              [
                1,
                "Ana",
                "admin"
              ],
              [
                2,
                "Ben",
                "user"
              ],
              [
                3,
                "Cy",
                "mod"
              ],
              [
                4,
                "Dee",
                "guest"
              ]
            ]
          }
        },
        "hiddenKey": "operators-p",
        "section": "Subquery patterns"
      }
    ]
  },
  {
    "id": "aggregate",
    "definition": "An aggregate turns a set of rows into one value. For example, AVG(gpa) gives the mean GPA of students with a recorded grade.",
    "mistake": "COUNT(*) counts every row. COUNT(gpa) skips rows where gpa is NULL.",
    "title": "Aggregate",
    "description": "COUNT, SUM, AVG, MIN, MAX",
    "totalCoding": 8,
    "lessons": [
      {
        "title": "Aggregate",
        "description": "Aggregate functions join many rows into one number. COUNT counts rows. SUM adds values. AVG finds the middle value. MIN and MAX find the smallest and biggest value.",
        "explanationPoints": [
          "COUNT(*) counts rows in a group.",
          "SUM, AVG, MIN and MAX work on number columns.",
          "Give a clear name with AS, like AVG(gpa) AS avg_gpa."
        ],
        "exampleQuery": "SELECT city, COUNT(*) AS n, AVG(gpa) AS avg_gpa\nFROM students\nGROUP BY city;"
      }
    ],
    "items": [
      {
        "id": "count-star",
        "title": "COUNT(*)",
        "short": "Count all rows in a group.",
        "explanation": "COUNT(*) counts every row in the group, even when a column value is missing. SQL does not look at any column value here. Use it when the question asks: how many rows are there?",
        "whereToUse": "Use COUNT(*) for total counts per city, per course, or per group in GROUP BY and HAVING.",
        "exampleQuery": "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city;",
        "exampleNote": "Result has one row per city. n is the number of students in that city."
      },
      {
        "id": "count-col",
        "title": "COUNT(column)",
        "short": "Count rows where the value exists.",
        "explanation": "COUNT(column) counts only rows where that column is not NULL. If a value is missing, SQL skips that row in the count. Use this when missing values should not be counted.",
        "whereToUse": "Use COUNT(grade) when some grades can be missing. Use COUNT(*) when every row must count.",
        "exampleQuery": "SELECT COUNT(gpa) AS gpa_count\nFROM students;",
        "exampleNote": "All 8 students have a GPA, so the count is 8."
      },
      {
        "id": "sum",
        "title": "SUM()",
        "short": "Add number values together.",
        "explanation": "SUM adds number values in a group and gives one total. Text columns cannot be summed. Give the result a clear name with AS.",
        "whereToUse": "Use SUM for total marks, total price, or total quantity in a group.",
        "exampleQuery": "SELECT SUM(gpa) AS total_gpa\nFROM students;",
        "exampleNote": "total_gpa is the sum of all GPA values."
      },
      {
        "id": "avg",
        "title": "AVG()",
        "short": "Find the average value.",
        "explanation": "AVG adds the values and divides by the count. The result can be a decimal number. SQL ignores NULL values in AVG.",
        "whereToUse": "Use AVG for average GPA, average price, or average marks.",
        "exampleQuery": "SELECT city, AVG(gpa) AS avg_gpa\nFROM students\nGROUP BY city;",
        "exampleNote": "avg_gpa is the average GPA for each city."
      },
      {
        "id": "min",
        "title": "MIN()",
        "short": "Find the smallest value.",
        "explanation": "MIN gives the smallest value in the group. It works for numbers, text, and dates. The result is only one value.",
        "whereToUse": "Use MIN for lowest price, earliest date, or weakest score.",
        "exampleQuery": "SELECT MIN(gpa) AS lowest_gpa\nFROM students;",
        "exampleNote": "lowest_gpa is the smallest GPA value."
      },
      {
        "id": "max",
        "title": "MAX()",
        "short": "Find the biggest value.",
        "explanation": "MAX gives the biggest value in the group. Like MIN, it returns one value for the whole table or group.",
        "whereToUse": "Use MAX for highest price, latest date, or top score.",
        "exampleQuery": "SELECT MAX(gpa) AS highest_gpa\nFROM students;",
        "exampleNote": "highest_gpa is the biggest GPA value."
      }
    ],
    "practiceQuestions": [
      {
        "title": "511. Game Play Analysis I",
        "lc": "LeetCode 511",
        "difficulty": "Easy",
        "task": "Find the first login date for each player. Show player_id and event_date (the earliest date).",
        "hint": "GROUP BY player_id and take MIN(event_date).",
        "check": "SELECT player_id, MIN(event_date) AS event_date FROM activity GROUP BY player_id;",
        "tables": [
          "activity"
        ],
        "visible": {
          "activity": {
            "cols": [
              "player_id",
              "device_id",
              "event_date",
              "games_played"
            ],
            "rows": [
              [
                1,
                2,
                "2016-03-01",
                5
              ],
              [
                1,
                2,
                "2016-05-02",
                6
              ],
              [
                2,
                3,
                "2017-06-25",
                1
              ],
              [
                3,
                1,
                "2016-03-02",
                0
              ],
              [
                3,
                4,
                "2018-07-03",
                5
              ]
            ]
          }
        },
        "hiddenKey": "aggregate-511",
        "section": "Aggregates"
      },
      {
        "title": "Cheapest Product (MIN)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Find the cheapest product price. Show one column: min_price.",
        "hint": "SELECT MIN(price) AS min_price FROM minprods;",
        "check": "SELECT MIN(price) AS min_price FROM minprods;",
        "tables": [
          "minprods"
        ],
        "visible": {
          "minprods": {
            "cols": [
              "id",
              "price"
            ],
            "rows": [
              [
                1,
                30
              ],
              [
                2,
                10
              ],
              [
                3,
                20
              ]
            ]
          }
        },
        "hiddenKey": "aggregate-minprice1",
        "section": "Aggregates"
      },
      {
        "title": "1082. Sales Analysis I",
        "lc": "LeetCode 1082",
        "difficulty": "Easy",
        "task": "Find the seller(s) with the highest total sales. Show seller_id only.",
        "hint": "GROUP BY seller_id, SUM(price) AS s, then keep rows where s equals MAX. Many solvers use a subquery: seller_id IN (SELECT ... ORDER BY SUM DESC LIMIT 1) is wrong for ties.",
        "check": "SELECT seller_id FROM salesan GROUP BY seller_id HAVING SUM(price) = (SELECT MAX(total) FROM (SELECT SUM(price) AS total FROM salesan GROUP BY seller_id));",
        "tables": [
          "sales2"
        ],
        "visible": {
          "salesan": {
            "cols": [
              "sale_id",
              "seller_id",
              "buyer_id",
              "sale_date",
              "price"
            ],
            "rows": [
              [
                1,
                1,
                1,
                "2019-01-01",
                10
              ],
              [
                2,
                1,
                2,
                "2019-01-01",
                10
              ],
              [
                3,
                2,
                3,
                "2019-01-01",
                15
              ],
              [
                4,
                3,
                4,
                "2019-01-01",
                20
              ],
              [
                5,
                3,
                5,
                "2019-01-01",
                5
              ]
            ]
          }
        },
        "hiddenKey": "aggregate-1082",
        "section": "Aggregates"
      },
      {
        "title": "Average Salary (AVG)",
        "lc": "LeetCode 1407",
        "difficulty": "Easy",
        "task": "Find the average salary of all employees. Show one column: avg_salary.",
        "hint": "SELECT AVG(salary) AS avg_salary FROM empsal;",
        "check": "SELECT AVG(salary) AS avg_salary FROM empsal;",
        "tables": [
          "empsal"
        ],
        "visible": {
          "empsal": {
            "cols": [
              "id",
              "salary"
            ],
            "rows": [
              [
                1,
                100
              ],
              [
                2,
                200
              ],
              [
                3,
                300
              ]
            ]
          }
        },
        "hiddenKey": "aggregate-1407",
        "section": "Aggregates"
      },
      {
        "title": "Total Sales Per Seller (SUM)",
        "lc": "LeetCode 1082",
        "difficulty": "Easy",
        "task": "Show each seller_id and total price sold. Column names: seller_id, total.",
        "hint": "GROUP BY seller_id and SUM(price) AS total.",
        "check": "SELECT seller_id, SUM(price) AS total FROM salesagg GROUP BY seller_id;",
        "tables": [
          "salesagg"
        ],
        "visible": {
          "salesagg": {
            "cols": [
              "sale_id",
              "seller_id",
              "price"
            ],
            "rows": [
              [
                1,
                1,
                10
              ],
              [
                2,
                1,
                20
              ],
              [
                3,
                2,
                15
              ]
            ]
          }
        },
        "hiddenKey": "aggregate-1082-2",
        "section": "Aggregates"
      },
      {
        "title": "Count Orders (COUNT)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Count how many orders there are. Show one column: order_count.",
        "hint": "SELECT COUNT(*) AS order_count FROM ordersagg;",
        "check": "SELECT COUNT(*) AS order_count FROM ordersagg;",
        "tables": [
          "ordersagg"
        ],
        "visible": {
          "ordersagg": {
            "cols": [
              "id",
              "amt"
            ],
            "rows": [
              [
                1,
                10
              ],
              [
                2,
                20
              ],
              [
                3,
                30
              ],
              [
                4,
                40
              ]
            ]
          }
        },
        "hiddenKey": "aggregate-p",
        "section": "Aggregates"
      }
    ]
  },
  {
    "id": "order-by",
    "definition": "ORDER BY sorts the result. ASC puts smaller values first and DESC puts larger values first. Each extra key breaks a tie in the keys before it.",
    "mistake": "LIMIT alone cannot guarantee the top three. Sort first, then add a unique key such as id to break ties.",
    "title": "Order By",
    "description": "Sort results the right way",
    "totalCoding": 4,
    "lessons": [
      {
        "title": "Order By",
        "description": "ORDER BY sorts the result rows. DESC sorts big to small. ASC sorts small to big. LIMIT keeps only the first rows after sorting.",
        "explanationPoints": [
          "ORDER BY gpa DESC puts the highest gpa first.",
          "You can sort by two columns, like ORDER BY gpa DESC, name ASC.",
          "Add LIMIT to keep only the top rows."
        ],
        "exampleQuery": "SELECT name, gpa\nFROM students\nORDER BY gpa DESC, name ASC\nLIMIT 3;"
      }
    ],
    "items": [
      {
        "id": "asc",
        "title": "ORDER BY ASC",
        "short": "Small to big order.",
        "explanation": "ASC means ascending order. Numbers go from small to big. Text goes from A to Z.",
        "whereToUse": "Use ASC when the question says oldest first, cheapest first, or A to Z.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nORDER BY gpa ASC;",
        "exampleNote": "The student with the lowest GPA comes first."
      },
      {
        "id": "desc",
        "title": "ORDER BY DESC",
        "short": "Big to small order.",
        "explanation": "DESC means descending order. Numbers go from big to small. Text goes from Z to A.",
        "whereToUse": "Use DESC for top scorers, newest dates, or highest price first.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nORDER BY gpa DESC;",
        "exampleNote": "The student with the highest GPA comes first."
      },
      {
        "id": "multi",
        "title": "Multiple Columns",
        "short": "Sort by two columns.",
        "explanation": "You can sort by more than one column. SQL first sorts by the first column. If values tie, SQL then sorts by the next column.",
        "whereToUse": "Use this when two students have the same GPA and you want a clean order by name.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nORDER BY gpa DESC, name ASC;",
        "exampleNote": "Higher GPA comes first. On a GPA tie, name A to Z comes first."
      },
      {
        "id": "topn",
        "title": "ORDER BY + LIMIT",
        "short": "Keep only the top rows.",
        "explanation": "LIMIT keeps only the first rows after sorting. If you sort DESC and add LIMIT 3, you get the top 3 rows.",
        "whereToUse": "Use ORDER BY with LIMIT for top 3, top 5, or latest 10 questions.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nORDER BY gpa DESC\nLIMIT 3;",
        "exampleNote": "Only the first 3 rows after sorting are returned."
      }
    ],
    "practiceQuestions": [
      {
        "title": "1757. Recyclable and Low Fat Products",
        "lc": "LeetCode 1757",
        "difficulty": "Easy",
        "task": "Find product_id for products that are both low_fats = 'Y' and recyclable = 'Y'.",
        "hint": "Use AND: low_fats = 'Y' AND recyclable = 'Y'.",
        "check": "SELECT product_id FROM products WHERE low_fats = 'Y' AND recyclable = 'Y';",
        "tables": [
          "products"
        ],
        "visible": {
          "products": {
            "cols": [
              "product_id",
              "low_fats",
              "recyclable"
            ],
            "rows": [
              [
                0,
                "Y",
                "Y"
              ],
              [
                1,
                "Y",
                "N"
              ],
              [
                2,
                "N",
                "Y"
              ],
              [
                3,
                "Y",
                "Y"
              ],
              [
                4,
                "N",
                "N"
              ]
            ]
          }
        },
        "hiddenKey": "order-by-1757",
        "section": "Sorting"
      },
      {
        "title": "1148. Article Views I",
        "lc": "LeetCode 1148",
        "difficulty": "Easy",
        "task": "Find all authors who viewed at least one of their own articles. Show distinct author_id, sorted ascending.",
        "hint": "author_id = viewer_id. DISTINCT removes repeat authors. ORDER BY author_id ASC.",
        "check": "SELECT DISTINCT author_id FROM views WHERE author_id = viewer_id ORDER BY author_id ASC;",
        "tables": [
          "views"
        ],
        "visible": {
          "views": {
            "cols": [
              "article_id",
              "author_id",
              "viewer_id",
              "view_date"
            ],
            "rows": [
              [
                1,
                3,
                5,
                "2019-08-01"
              ],
              [
                1,
                3,
                6,
                "2019-08-02"
              ],
              [
                2,
                7,
                7,
                "2019-08-01"
              ],
              [
                2,
                7,
                6,
                "2019-08-02"
              ],
              [
                4,
                7,
                1,
                "2019-07-22"
              ],
              [
                3,
                4,
                4,
                "2019-07-21"
              ],
              [
                3,
                4,
                4,
                "2019-07-21"
              ]
            ]
          }
        },
        "hiddenKey": "order-by-1148",
        "section": "Sorting"
      },
      {
        "title": "Top 3 Students (LIMIT)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show the top 3 students by GPA, highest first. Show name and gpa.",
        "hint": "ORDER BY gpa DESC LIMIT 3.",
        "check": "SELECT name, gpa FROM topstudents ORDER BY gpa DESC LIMIT 3;",
        "tables": [
          "topstudents"
        ],
        "visible": {
          "topstudents": {
            "cols": [
              "id",
              "name",
              "gpa"
            ],
            "rows": [
              [
                1,
                "A",
                3.1
              ],
              [
                2,
                "B",
                3.9
              ],
              [
                3,
                "C",
                3.5
              ],
              [
                4,
                "D",
                2.8
              ],
              [
                5,
                "E",
                3.7
              ]
            ]
          }
        },
        "hiddenKey": "order-by-p",
        "section": "Sorting"
      },
      {
        "title": "Cheapest First (ASC)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show product names ordered by price, cheapest first.",
        "hint": "ORDER BY price ASC.",
        "check": "SELECT name FROM prodsort ORDER BY price ASC;",
        "tables": [
          "prodsort"
        ],
        "visible": {
          "prodsort": {
            "cols": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                1,
                "Pen",
                5
              ],
              [
                2,
                "Book",
                20
              ],
              [
                3,
                "Bag",
                15
              ]
            ]
          }
        },
        "hiddenKey": "order-by-p-2",
        "section": "Sorting"
      },
      {
        "title": "Sort by Two Columns",
        "lc": "Practice",
        "difficulty": "Medium",
        "task": "Show name and score ordered by score descending, then name ascending for ties.",
        "hint": "ORDER BY score DESC, name ASC.",
        "check": "SELECT name, score FROM twocol ORDER BY score DESC, name ASC;",
        "tables": [
          "twocol"
        ],
        "visible": {
          "twocol": {
            "cols": [
              "id",
              "name",
              "score"
            ],
            "rows": [
              [
                1,
                "Ben",
                90
              ],
              [
                2,
                "Ana",
                90
              ],
              [
                3,
                "Cy",
                80
              ]
            ]
          }
        },
        "hiddenKey": "order-by-p-3",
        "section": "Sorting"
      }
    ]
  },
  {
    "id": "group-by",
    "definition": "GROUP BY gathers rows with the same key. Grouping by city gives one result row for each city, so you can compare student counts.",
    "mistake": "WHERE filters individual rows before grouping. Use HAVING to filter groups by COUNT(*) or another aggregate.",
    "title": "Group By",
    "description": "Group rows and filter groups",
    "totalCoding": 8,
    "lessons": [
      {
        "title": "Group By",
        "description": "GROUP BY puts rows with the same value into one group. COUNT, SUM and AVG then work on each group. HAVING filters the groups after they are made.",
        "explanationPoints": [
          "GROUP BY city makes one group for each city.",
          "WHERE filters rows before grouping. HAVING filters groups after grouping.",
          "Show the group column and the aggregate together, with AS names."
        ],
        "exampleQuery": "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city\nHAVING COUNT(*) >= 2;"
      }
    ],
    "items": [
      {
        "id": "group-basics",
        "title": "GROUP BY Basics",
        "short": "Rows with same value, one group.",
        "explanation": "GROUP BY puts rows with the same value into one group. Bristol rows become one group. Leeds rows become another group.",
        "whereToUse": "Use GROUP BY when the result needs one row per city, per course, or per category.",
        "exampleQuery": "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city;",
        "exampleNote": "There is one row for each city."
      },
      {
        "id": "group-count",
        "title": "GROUP BY + COUNT",
        "short": "Count rows in each group.",
        "explanation": "GROUP BY makes the groups. COUNT(*) then counts rows inside each group. The two parts work together.",
        "whereToUse": "Use this for per-city count, per-course count, or per-department count questions.",
        "exampleQuery": "SELECT dept, COUNT(*) AS n\nFROM courses\nGROUP BY dept;",
        "exampleNote": "Each department row shows how many courses it has."
      },
      {
        "id": "having",
        "title": "HAVING Filter",
        "short": "Filter after grouping.",
        "explanation": "HAVING filters groups after GROUP BY makes them. It can test COUNT, SUM, or AVG of the group. WHERE cannot test group totals.",
        "whereToUse": "Use HAVING when the condition is on a group total, like count more than 2.",
        "exampleQuery": "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city\nHAVING COUNT(*) >= 2;",
        "exampleNote": "Only cities with at least 2 students are returned."
      },
      {
        "id": "where-vs-having",
        "title": "WHERE vs HAVING",
        "short": "Row filter vs group filter.",
        "explanation": "WHERE filters single rows before grouping. HAVING filters finished groups after grouping. Use WHERE for GPA or city. Use HAVING for count or average.",
        "whereToUse": "Put row tests in WHERE. Put group tests in HAVING.",
        "exampleQuery": "SELECT city, COUNT(*) AS n\nFROM students\nWHERE gpa >= 3.0\nGROUP BY city\nHAVING COUNT(*) >= 2;",
        "exampleNote": "First rows with GPA 3.0 or more stay. Then groups with at least 2 rows stay."
      }
    ],
    "practiceQuestions": [
      {
        "title": "182. Duplicate Emails",
        "lc": "LeetCode 182",
        "difficulty": "Easy",
        "task": "Write a query to show all duplicate emails in the person_dup table.",
        "hint": "GROUP BY email, then HAVING COUNT(*) > 1 keeps only the repeated emails.",
        "check": "SELECT email FROM person_dup GROUP BY email HAVING COUNT(*) > 1;",
        "tables": [
          "person_dup"
        ],
        "visible": {
          "person_dup": {
            "cols": [
              "id",
              "email"
            ],
            "rows": [
              [
                1,
                "john@example.com"
              ],
              [
                2,
                "bob@example.com"
              ],
              [
                3,
                "john@example.com"
              ],
              [
                4,
                "sam@example.com"
              ],
              [
                5,
                "sam@example.com"
              ]
            ]
          }
        },
        "hiddenKey": "group-by-182",
        "section": "Grouping"
      },
      {
        "title": "1693. Daily Leads and Partners",
        "lc": "LeetCode 1693",
        "difficulty": "Easy",
        "task": "For each date_id and make_name, find unique_leads (count distinct lead_id) and unique_partners (count distinct partner_id).",
        "hint": "GROUP BY date_id, make_name. COUNT(DISTINCT lead_id) and COUNT(DISTINCT partner_id).",
        "check": "SELECT date_id, make_name, COUNT(*) AS leads FROM daily1693 GROUP BY date_id, make_name;",
        "tables": [
          "Daily"
        ],
        "visible": {
          "daily1693": {
            "cols": [
              "date_id",
              "make_name",
              "lead_id",
              "partner_id"
            ],
            "rows": [
              [
                "2020-12-08",
                "toyota",
                0,
                1
              ],
              [
                "2020-12-08",
                "toyota",
                1,
                1
              ],
              [
                "2020-12-08",
                "toyota",
                1,
                2
              ],
              [
                "2020-12-07",
                "toyota",
                0,
                2
              ],
              [
                "2020-12-07",
                "toyota",
                0,
                3
              ],
              [
                "2019-12-19",
                "honda",
                1,
                2
              ],
              [
                "2019-12-19",
                "honda",
                2,
                2
              ],
              [
                "2019-12-19",
                "honda",
                2,
                1
              ],
              [
                "2019-12-19",
                "honda",
                3,
                1
              ],
              [
                "2019-12-19",
                "honda",
                3,
                2
              ]
            ]
          }
        },
        "hiddenKey": "group-by-1693",
        "section": "WHERE & operators"
      },
      {
        "title": "596. Classes More Than 5 Students",
        "lc": "LeetCode 596",
        "difficulty": "Easy",
        "task": "Find all classes with at least 5 students. Show class.",
        "hint": "GROUP BY class, HAVING COUNT(*) >= 5.",
        "check": "SELECT class FROM courses5 GROUP BY class HAVING COUNT(*) >= 5;",
        "tables": [
          "courses5"
        ],
        "visible": {
          "courses5": {
            "cols": [
              "student",
              "class"
            ],
            "rows": [
              [
                "A",
                "Math"
              ],
              [
                "B",
                "English"
              ],
              [
                "C",
                "Math"
              ],
              [
                "D",
                "Biology"
              ],
              [
                "E",
                "Math"
              ],
              [
                "F",
                "Computer"
              ],
              [
                "G",
                "Math"
              ],
              [
                "H",
                "Math"
              ],
              [
                "I",
                "Math"
              ],
              [
                "J",
                "English"
              ]
            ]
          }
        },
        "hiddenKey": "group-by-596",
        "section": "Grouping"
      },
      {
        "title": "Orders Per Customer (GROUP BY)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show each customer and how many orders they placed. Columns: customer, order_count.",
        "hint": "GROUP BY customer, COUNT(*) AS order_count.",
        "check": "SELECT customer, COUNT(*) AS order_count FROM custorders GROUP BY customer;",
        "tables": [
          "custorders"
        ],
        "visible": {
          "custorders": {
            "cols": [
              "id",
              "customer"
            ],
            "rows": [
              [
                1,
                "Ana"
              ],
              [
                2,
                "Ben"
              ],
              [
                3,
                "Ana"
              ],
              [
                4,
                "Ana"
              ],
              [
                5,
                "Ben"
              ]
            ]
          }
        },
        "hiddenKey": "group-by-p",
        "section": "Grouping"
      },
      {
        "title": "Big Spenders (HAVING)",
        "lc": "Practice",
        "difficulty": "Medium",
        "task": "Show customers whose total amount is more than 100. Columns: customer, total.",
        "hint": "GROUP BY customer HAVING SUM(amt) > 100.",
        "check": "SELECT customer, SUM(amt) AS total FROM spenders GROUP BY customer HAVING SUM(amt) > 100;",
        "tables": [
          "spenders"
        ],
        "visible": {
          "spenders": {
            "cols": [
              "id",
              "customer",
              "amt"
            ],
            "rows": [
              [
                1,
                "Ana",
                60
              ],
              [
                2,
                "Ana",
                60
              ],
              [
                3,
                "Ben",
                10
              ],
              [
                4,
                "Cy",
                150
              ]
            ]
          }
        },
        "hiddenKey": "group-by-p-2",
        "section": "Grouping"
      },
      {
        "title": "Sales By City (GROUP BY)",
        "lc": "LeetCode 1693",
        "difficulty": "Easy",
        "task": "Show each city and the number of sales rows. Columns: city, sales_count.",
        "hint": "GROUP BY city, COUNT(*) AS sales_count.",
        "check": "SELECT city, COUNT(*) AS sales_count FROM citysales GROUP BY city;",
        "tables": [
          "citysales"
        ],
        "visible": {
          "citysales": {
            "cols": [
              "id",
              "city"
            ],
            "rows": [
              [
                1,
                "Delhi"
              ],
              [
                2,
                "Mumbai"
              ],
              [
                3,
                "Delhi"
              ],
              [
                4,
                "Pune"
              ]
            ]
          }
        },
        "hiddenKey": "group-by-1693-2",
        "section": "Grouping"
      }
    ]
  },
  {
    "id": "case",
    "definition": "CASE assigns a value to each row. SQL tests the WHEN conditions in order and uses the first one that matches.",
    "mistake": "Check the highest threshold first when awarding grades. Otherwise a score of 95 can match the 70-point band too early.",
    "title": "Case",
    "description": "If-else logic inside SQL",
    "totalCoding": 6,
    "lessons": [
      {
        "title": "Case",
        "description": "CASE works like if, then, else. SQL tests each WHEN in order. The first true test gives the value. ELSE gives a value when no test is true.",
        "explanationPoints": [
          "CASE WHEN tests a condition, then THEN gives the result.",
          "Use ELSE for the value when no WHEN test is true.",
          "End with END and give the column a name with AS."
        ],
        "exampleQuery": "SELECT name,\n  CASE WHEN gpa >= 3.5 THEN 'Excellent' ELSE 'Okay' END AS band\nFROM students;"
      }
    ],
    "items": [
      {
        "id": "case-basic",
        "title": "Basic CASE WHEN",
        "short": "If, then, else in SQL.",
        "explanation": "CASE tests conditions from top to bottom. The first true WHEN gives its THEN value. SQL then stops testing for that row.",
        "whereToUse": "Use CASE to make a label or category column from a number value.",
        "exampleQuery": "SELECT name,\n  CASE WHEN gpa >= 3.5 THEN 'Excellent' ELSE 'Okay' END AS band\nFROM students;",
        "exampleNote": "Students with GPA 3.5 or more get band Excellent."
      },
      {
        "id": "case-multi",
        "title": "Multiple WHEN",
        "short": "Many if conditions.",
        "explanation": "You can write many WHEN lines. SQL checks them in order. Only the first true WHEN result is used for that row.",
        "whereToUse": "Use this for grades: A, B, C, or for age bands and price bands.",
        "exampleQuery": "SELECT name,\n  CASE\n    WHEN gpa >= 3.8 THEN 'A'\n    WHEN gpa >= 3.5 THEN 'B'\n    WHEN gpa >= 3.0 THEN 'C'\n    ELSE 'D'\n  END AS grade_band\nFROM students;",
        "exampleNote": "Each student gets one grade band from the first matching WHEN."
      },
      {
        "id": "case-else",
        "title": "ELSE Fallback",
        "short": "Value when no test is true.",
        "explanation": "ELSE gives the value when no WHEN test is true. Without ELSE, SQL returns NULL for rows with no match.",
        "whereToUse": "Always add ELSE when a row must never get a blank or NULL answer.",
        "exampleQuery": "SELECT name,\n  CASE WHEN city = 'Bristol' THEN 'Home city' ELSE 'Other city' END AS label\nFROM students;",
        "exampleNote": "Bristol students get Home city. All others get Other city."
      },
      {
        "id": "case-band",
        "title": "CASE for Bands",
        "short": "Turn numbers into words.",
        "explanation": "CASE is good for turning numbers into readable bands. The original number column stays. The new band column explains the number.",
        "whereToUse": "Use bands for GPA levels, salary ranges, or risk levels in reports.",
        "exampleQuery": "SELECT name, gpa,\n  CASE WHEN gpa >= 3.5 THEN 'High' WHEN gpa >= 3.0 THEN 'Medium' ELSE 'Low' END AS level\nFROM students;",
        "exampleNote": "level shows High, Medium, or Low for each student."
      }
    ],
    "practiceQuestions": [
      {
        "title": "627. Swap Salary (CASE)",
        "lc": "LeetCode 627",
        "difficulty": "Easy",
        "task": "Swap 'f' and 'm' in the emp table. Show id, name, sex and salary with sex swapped.",
        "hint": "CASE WHEN sex = 'f' THEN 'm' ELSE 'f' END.",
        "check": "SELECT id, name, CASE WHEN sex = 'f' THEN 'm' ELSE 'f' END AS sex, salary FROM emp;",
        "tables": [
          "emp"
        ],
        "visible": {
          "emp": {
            "cols": [
              "id",
              "name",
              "sex",
              "salary"
            ],
            "rows": [
              [
                1,
                "A",
                "m",
                2500
              ],
              [
                2,
                "B",
                "f",
                1500
              ],
              [
                3,
                "C",
                "m",
                5500
              ],
              [
                4,
                "D",
                "f",
                500
              ]
            ]
          }
        },
        "hiddenKey": "case-627",
        "section": "CASE logic"
      },
      {
        "title": "Bonus Points (CASE)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show employee name and bonus flag. Bonus is 'High' if sales is 1000 or more, 'Medium' if sales is 500 or more, else 'Low'. Columns: name, bonus.",
        "hint": "CASE WHEN sales >= 1000 THEN 'High' WHEN sales >= 500 THEN 'Medium' ELSE 'Low' END.",
        "check": "SELECT name, CASE WHEN sales >= 1000 THEN 'High' WHEN sales >= 500 THEN 'Medium' ELSE 'Low' END AS bonus FROM sellerbonus;",
        "tables": [
          "sellerbonus"
        ],
        "visible": {
          "sellerbonus": {
            "cols": [
              "id",
              "name",
              "sales"
            ],
            "rows": [
              [
                1,
                "Ana",
                1200
              ],
              [
                2,
                "Ben",
                700
              ],
              [
                3,
                "Cy",
                200
              ]
            ]
          }
        },
        "hiddenKey": "case-bonus1",
        "section": "CASE logic"
      },
      {
        "title": "Grade Bands (CASE)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show name and band. Band is 'A' if score >= 80, 'B' if score >= 60, else 'C'.",
        "hint": "CASE WHEN score >= 80 THEN 'A' WHEN score >= 60 THEN 'B' ELSE 'C' END.",
        "check": "SELECT name, CASE WHEN score >= 80 THEN 'A' WHEN score >= 60 THEN 'B' ELSE 'C' END AS band FROM grades;",
        "tables": [
          "grades"
        ],
        "visible": {
          "grades": {
            "cols": [
              "id",
              "name",
              "score"
            ],
            "rows": [
              [
                1,
                "Ana",
                90
              ],
              [
                2,
                "Ben",
                70
              ],
              [
                3,
                "Cy",
                40
              ]
            ]
          }
        },
        "hiddenKey": "case-p",
        "section": "CASE logic"
      },
      {
        "title": "Yes No Flag (CASE)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show name and active_flag: 'Yes' if active is 1, else 'No'.",
        "hint": "CASE WHEN active = 1 THEN 'Yes' ELSE 'No' END.",
        "check": "SELECT name, CASE WHEN active = 1 THEN 'Yes' ELSE 'No' END AS active_flag FROM members;",
        "tables": [
          "members"
        ],
        "visible": {
          "members": {
            "cols": [
              "id",
              "name",
              "active"
            ],
            "rows": [
              [
                1,
                "Ana",
                1
              ],
              [
                2,
                "Ben",
                0
              ],
              [
                3,
                "Cy",
                1
              ]
            ]
          }
        },
        "hiddenKey": "case-p-2",
        "section": "CASE logic"
      }
    ]
  },
  {
    "id": "window",
    "definition": "A window function calculates across related rows while keeping each row visible. PARTITION BY restarts the calculation for each group.",
    "mistake": "ORDER BY inside OVER controls the calculation. Add an outer ORDER BY to display the final rows in that order.",
    "title": "Window",
    "description": "OVER, PARTITION BY, running totals",
    "totalCoding": 7,
    "lessons": [
      {
        "title": "Window",
        "description": "A window function works inside a group, but rows stay separate. OVER says which rows form the window. PARTITION BY splits rows into windows.",
        "explanationPoints": [
          "OVER() tells SQL where the window starts and ends.",
          "PARTITION BY makes one window for each group value.",
          "Unlike GROUP BY, window functions do not collapse rows."
        ],
        "exampleQuery": "SELECT name, city, gpa,\n  ROW_NUMBER() OVER (PARTITION BY city ORDER BY gpa DESC) AS r\nFROM students;"
      }
    ],
    "items": [
      {
        "id": "row-number",
        "title": "ROW_NUMBER()",
        "short": "Number rows in order.",
        "explanation": "ROW_NUMBER gives 1, 2, 3 to rows in the window order. Every row gets a different number, even on a tie. Rows stay separate.",
        "whereToUse": "Use ROW_NUMBER to number a list or to pick the first row in each group.",
        "exampleQuery": "SELECT name, gpa,\n  ROW_NUMBER() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
        "exampleNote": "r is 1 for the highest GPA, 2 for the next, and so on."
      },
      {
        "id": "rank",
        "title": "RANK()",
        "short": "Rank with gaps for ties.",
        "explanation": "RANK gives the same rank to tied rows. After a tie, RANK skips numbers. Example ranks can be 1, 2, 2, 4.",
        "whereToUse": "Use RANK when tied students should share the same rank.",
        "exampleQuery": "SELECT name, gpa,\n  RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
        "exampleNote": "Tied GPA values get the same rank."
      },
      {
        "id": "partition",
        "title": "PARTITION BY",
        "short": "Window per group.",
        "explanation": "PARTITION BY splits rows into windows by group value. Ranking restarts inside each group. Rows still stay separate.",
        "whereToUse": "Use PARTITION BY city to rank students inside each city, not across all cities.",
        "exampleQuery": "SELECT name, city, gpa,\n  RANK() OVER (PARTITION BY city ORDER BY gpa DESC) AS city_rank\nFROM students;",
        "exampleNote": "city_rank starts from 1 again in each city."
      },
      {
        "id": "running-sum",
        "title": "Running Total",
        "short": "SUM OVER ordered rows.",
        "explanation": "SUM with OVER adds values row by row in window order. Each row shows the total up to that row. This is called a running total.",
        "whereToUse": "Use a running total for cumulative sales, cumulative marks, or progress by date.",
        "exampleQuery": "SELECT name, gpa,\n  SUM(gpa) OVER (ORDER BY name) AS running_total\nFROM students;",
        "exampleNote": "running_total grows row by row in name order."
      }
    ],
    "practiceQuestions": [
      {
        "title": "177. Nth Highest Salary (Window)",
        "lc": "LeetCode 177",
        "difficulty": "Medium",
        "task": "Find the 2nd highest distinct salary in emp2. Show it as SecondHighestSalary. If none, show NULL.",
        "hint": "DENSE_RANK() OVER (ORDER BY salary DESC). Keep rank 2 with LIMIT 1, or use a subquery OFFSET. DENSE_RANK is safest for duplicates.",
        "check": "SELECT MAX(salary) AS SecondHighestSalary FROM emp2 WHERE salary < (SELECT MAX(salary) FROM emp2);",
        "tables": [
          "emp2"
        ],
        "visible": {
          "emp2": {
            "cols": [
              "id",
              "salary"
            ],
            "rows": [
              [
                1,
                100
              ],
              [
                2,
                200
              ],
              [
                3,
                300
              ]
            ]
          }
        },
        "hiddenKey": "window-177",
        "section": "Window & rank"
      },
      {
        "title": "Dense Rank Per Department",
        "lc": "Practice",
        "difficulty": "Medium",
        "task": "Show name, dept, salary and rank. Rank is dense rank inside each dept by salary descending, using DENSE_RANK() OVER (PARTITION BY dept ...). Include salary in SELECT.",
        "hint": "Use DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC). Equal salaries share a rank.",
        "check": "SELECT name, dept, salary, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank FROM deptpay;",
        "tables": [
          "deptpay"
        ],
        "visible": {
          "deptpay": {
            "cols": [
              "id",
              "name",
              "dept",
              "salary"
            ],
            "rows": [
              [
                1,
                "Ana",
                "IT",
                900
              ],
              [
                2,
                "Ben",
                "IT",
                700
              ],
              [
                3,
                "Cy",
                "HR",
                500
              ],
              [
                4,
                "Dee",
                "HR",
                500
              ]
            ]
          }
        },
        "hiddenKey": "window-dense1",
        "section": "Ranking"
      },
      {
        "title": "Row Number Per Group",
        "lc": "Practice",
        "difficulty": "Medium",
        "task": "Show name, dept, salary and rn. rn is row number inside each dept, ordered by name.",
        "hint": "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY name) AS rn.",
        "check": "SELECT name, dept, salary, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY name) AS rn FROM wemp;",
        "tables": [
          "wemp"
        ],
        "visible": {
          "wemp": {
            "cols": [
              "id",
              "name",
              "dept",
              "salary"
            ],
            "rows": [
              [
                1,
                "Ana",
                "IT",
                900
              ],
              [
                2,
                "Ben",
                "IT",
                700
              ],
              [
                3,
                "Cy",
                "HR",
                500
              ]
            ]
          }
        },
        "hiddenKey": "window-p",
        "section": "Ranking"
      }
    ]
  },
  {
    "id": "ranking",
    "definition": "Ranking assigns positions in a sorted group. For scores of 90, 90 and 80, RANK gives 1, 1 and 3. DENSE_RANK gives 1, 1 and 2.",
    "mistake": "Adding a unique id to a RANK window breaks ties. Use it in the outer sort when tied scores should share a rank.",
    "title": "Ranking",
    "description": "ROW_NUMBER, RANK, DENSE_RANK",
    "totalCoding": 7,
    "lessons": [
      {
        "title": "Ranking",
        "description": "Ranking functions give a number rank to each row. ROW_NUMBER gives 1, 2, 3 with no gaps. RANK gives the same rank for ties, then skips numbers.",
        "explanationPoints": [
          "ROW_NUMBER() numbers rows one by one, even for ties.",
          "RANK() gives tied rows the same rank, then skips the next numbers.",
          "ORDER BY inside OVER() decides who gets rank 1."
        ],
        "exampleQuery": "SELECT name, gpa,\n  RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;"
      }
    ],
    "items": [
      {
        "id": "rn",
        "title": "ROW_NUMBER",
        "short": "1, 2, 3 with no ties.",
        "explanation": "ROW_NUMBER numbers rows one by one. Tied rows still get different numbers. The number depends only on row order.",
        "whereToUse": "Use ROW_NUMBER when you need a clean list number for every row.",
        "exampleQuery": "SELECT name, gpa,\n  ROW_NUMBER() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
        "exampleNote": "No two rows share the same r value."
      },
      {
        "id": "rank2",
        "title": "RANK",
        "short": "Same rank for ties, then skip.",
        "explanation": "RANK gives tied rows the same rank. The next rank skips numbers after the tie.",
        "whereToUse": "Use RANK for exam ranks where tied students share a position.",
        "exampleQuery": "SELECT name, gpa,\n  RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
        "exampleNote": "Equal GPA values share the same rank."
      },
      {
        "id": "dense",
        "title": "DENSE_RANK",
        "short": "Same rank for ties, no skip.",
        "explanation": "DENSE_RANK gives tied rows the same rank. But it does not skip numbers after a tie. Ranks stay continuous: 1, 2, 2, 3.",
        "whereToUse": "Use DENSE_RANK when you want ranks without gaps.",
        "exampleQuery": "SELECT name, gpa,\n  DENSE_RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
        "exampleNote": "Equal GPA values share a rank, and the next rank does not skip."
      },
      {
        "id": "rank-group",
        "title": "Rank Per Group",
        "short": "Ranking inside each group.",
        "explanation": "PARTITION BY restarts ranking inside each group. Each city, class, or category gets its own ranks.",
        "whereToUse": "Use this for topper in each city or rank in each class questions.",
        "exampleQuery": "SELECT name, city, gpa,\n  ROW_NUMBER() OVER (PARTITION BY city ORDER BY gpa DESC) AS r\nFROM students;",
        "exampleNote": "r is the rank inside the student's own city."
      }
    ],
    "practiceQuestions": [
      {
        "title": "176. Second Highest Salary",
        "lc": "LeetCode 176",
        "difficulty": "Medium",
        "task": "Find the second highest salary in Employee. Show it as SecondHighestSalary. If none, show NULL.",
        "hint": "SELECT MAX(salary) ... WHERE salary < (SELECT MAX(salary)) is classic. Or DENSE_RANK = 2 then MAX.",
        "check": "SELECT MAX(salary) AS SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);",
        "tables": [
          "Employee"
        ],
        "visible": {
          "Employee": {
            "cols": [
              "id",
              "salary"
            ],
            "rows": [
              [
                1,
                100
              ],
              [
                2,
                200
              ],
              [
                3,
                300
              ]
            ]
          }
        },
        "hiddenKey": "ranking-176",
        "section": "Window & rank"
      },
      {
        "title": "184. Department Highest Salary",
        "lc": "LeetCode 184",
        "difficulty": "Medium",
        "task": "Find employees who earn the highest salary overall. Show Department, Employee and Salary.",
        "hint": "Rank inside each department: RANK() OVER (PARTITION BY department ORDER BY salary DESC), keep rank 1.",
        "check": "SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary FROM deptemp e JOIN dept184 d ON e.departmentid = d.id WHERE e.salary = (SELECT MAX(salary) FROM deptemp);",
        "tables": [
          "deptemp",
          "Department"
        ],
        "visible": {
          "deptemp": {
            "cols": [
              "id",
              "name",
              "salary",
              "departmentid"
            ],
            "rows": [
              [
                1,
                "Joe",
                70000,
                1
              ],
              [
                2,
                "Jim",
                90000,
                1
              ],
              [
                3,
                "Henry",
                80000,
                2
              ],
              [
                4,
                "Sam",
                60000,
                2
              ],
              [
                5,
                "Max",
                90000,
                1
              ]
            ]
          },
          "dept184": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "IT"
              ],
              [
                2,
                "Sales"
              ]
            ]
          }
        },
        "hiddenKey": "ranking-184",
        "section": "Window & rank"
      },
      {
        "title": "Dense Rank Scores",
        "lc": "LeetCode 178",
        "difficulty": "Medium",
        "task": "Show score and dense rank, highest score gets rank 1. Columns: score, rank.",
        "hint": "DENSE_RANK() OVER (ORDER BY score DESC) AS rank.",
        "check": "SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rank FROM rscores;",
        "tables": [
          "rscores"
        ],
        "visible": {
          "rscores": {
            "cols": [
              "id",
              "score"
            ],
            "rows": [
              [
                1,
                90
              ],
              [
                2,
                80
              ],
              [
                3,
                80
              ],
              [
                4,
                70
              ]
            ]
          }
        },
        "hiddenKey": "ranking-178",
        "section": "Ranking"
      },
      {
        "title": "Third Highest Salary",
        "lc": "LeetCode 177",
        "difficulty": "Medium",
        "task": "Show the third highest salary as ThirdHighestSalary. If there is no third highest, show NULL.",
        "hint": "Use MAX with salary < second highest trick twice, or nested MAX.",
        "check": "SELECT MAX(salary) AS ThirdHighestSalary FROM remp3 WHERE salary < (SELECT MAX(salary) FROM remp3 WHERE salary < (SELECT MAX(salary) FROM remp3));",
        "tables": [
          "remp3"
        ],
        "visible": {
          "remp3": {
            "cols": [
              "id",
              "salary"
            ],
            "rows": [
              [
                1,
                100
              ],
              [
                2,
                200
              ],
              [
                3,
                300
              ],
              [
                4,
                200
              ]
            ]
          }
        },
        "hiddenKey": "ranking-177",
        "section": "Window & rank"
      }
    ]
  },
  {
    "id": "joins",
    "definition": "A JOIN pairs rows from two tables using a condition. Each enrollment can link a student to a course using their IDs.",
    "mistake": "One student can have many enrollments. Count distinct student IDs when you need a headcount after the join.",
    "title": "Joins",
    "description": "Link two tables with a shared id",
    "totalCoding": 8,
    "lessons": [
      {
        "title": "Joins",
        "description": "JOIN links two tables by a shared id. ON says how rows match. LEFT JOIN keeps all rows from the left table, even with no match.",
        "explanationPoints": [
          "JOIN uses a shared id, like student_id = id.",
          "ON says how rows from the two tables match.",
          "LEFT JOIN keeps every left row. Missing values show as NULL."
        ],
        "exampleQuery": "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id\nLIMIT 5;"
      }
    ],
    "items": [
      {
        "id": "inner",
        "title": "INNER JOIN",
        "short": "Only matching rows.",
        "explanation": "INNER JOIN keeps rows that match in both tables. If there is no match, the row is removed. This is the normal JOIN behaviour.",
        "whereToUse": "Use JOIN when you need data from two tables and only matched rows are valid.",
        "exampleQuery": "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id\nLIMIT 5;",
        "exampleNote": "Each row shows a student name with a course title."
      },
      {
        "id": "left-join",
        "title": "LEFT JOIN",
        "short": "Keep all left rows.",
        "explanation": "LEFT JOIN keeps every row from the left table. If no match exists on the right, values show as NULL. No left row is lost.",
        "whereToUse": "Use LEFT JOIN to find records with no match, like students with no enrollment.",
        "exampleQuery": "SELECT s.name, c.title\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nLEFT JOIN courses c ON e.course_id = c.id\nLIMIT 8;",
        "exampleNote": "Students with no course still appear with an empty title."
      },
      {
        "id": "multi-join",
        "title": "Multiple JOINs",
        "short": "Join three tables.",
        "explanation": "JOIN is a table, not a column, in the query. Each JOIN adds one more table and one ON match. Two JOINs can link three tables together.",
        "whereToUse": "Use multiple JOINs when the answer needs names from three tables in one result.",
        "exampleQuery": "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id;",
        "exampleNote": "Name comes from students. Title comes from courses."
      },
      {
        "id": "alias",
        "title": "Table Aliases",
        "short": "Short names s, c, e.",
        "explanation": "An alias is a short name for a table, like students AS s. After the alias, use s.name instead of students.name. It makes long queries readable.",
        "whereToUse": "Use short aliases whenever you join tables. It prevents mistakes in long queries.",
        "exampleQuery": "SELECT s.name, s.gpa\nFROM students s\nWHERE s.gpa >= 3.5;",
        "exampleNote": "s means the students table in this query."
      },
      {
        "id": "join-on",
        "title": "JOIN ON Match",
        "short": "How rows match.",
        "explanation": "ON says which values must match between tables. The match is usually an id, like student_id = id. Without ON, SQL cannot link the rows.",
        "whereToUse": "Always write ON with the shared id condition in every JOIN.",
        "exampleQuery": "SELECT s.name, e.grade\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nLIMIT 5;",
        "exampleNote": "Only enrollments rows with a matching student id are shown."
      }
    ],
    "practiceQuestions": [
      {
        "title": "175. Combine Two Tables",
        "lc": "LeetCode 175",
        "difficulty": "Easy",
        "task": "Write a query to show FirstName, LastName, City and State for each person. Persons may have no address.",
        "hint": "LEFT JOIN Address on PersonId. FirstName/LastName come from Person.",
        "check": "SELECT p.FirstName, p.LastName, a.City, a.State FROM Person175 p LEFT JOIN Address a ON p.PersonId = a.PersonId;",
        "tables": [
          "Person175",
          "Address"
        ],
        "visible": {
          "Person175": {
            "cols": [
              "PersonId",
              "FirstName",
              "LastName"
            ],
            "rows": [
              [
                1,
                "Wang",
                "Allen"
              ],
              [
                2,
                "Alice",
                "Bob"
              ]
            ]
          },
          "Address": {
            "cols": [
              "AddressId",
              "PersonId",
              "City",
              "State"
            ],
            "rows": [
              [
                1,
                2,
                "New York City",
                "New York"
              ],
              [
                2,
                3,
                "Leeds",
                "York"
              ]
            ]
          }
        },
        "hiddenKey": "joins-175",
        "section": "JOIN basics"
      },
      {
        "title": "183. Customers Who Never Order",
        "lc": "LeetCode 183",
        "difficulty": "Easy",
        "task": "Find customers who never order. Show their names only.",
        "hint": "LEFT JOIN Orders, keep customerId IS NULL. Or NOT IN with a subquery (careful with NULLs, LEFT JOIN is safest).",
        "check": "SELECT c.Name FROM Customers c LEFT JOIN Orders o ON c.Id = o.CustomerId WHERE o.CustomerId IS NULL;",
        "tables": [
          "Customers",
          "Orders"
        ],
        "visible": {
          "Customers": {
            "cols": [
              "Id",
              "Name"
            ],
            "rows": [
              [
                1,
                "Joe"
              ],
              [
                2,
                "Henry"
              ],
              [
                3,
                "Sam"
              ],
              [
                4,
                "Max"
              ]
            ]
          },
          "Orders": {
            "cols": [
              "Id",
              "CustomerId"
            ],
            "rows": [
              [
                1,
                3
              ],
              [
                2,
                1
              ]
            ]
          }
        },
        "hiddenKey": "joins-183",
        "section": "JOIN basics"
      },
      {
        "title": "1378. Replace Employee ID With The Unique Identifier",
        "lc": "LeetCode 1378",
        "difficulty": "Easy",
        "task": "Show unique_id and name for each employee. If there is no unique_id, show NULL.",
        "hint": "LEFT JOIN: employees LEFT JOIN employeeuni ON employees.id = employeeuni.id.",
        "check": "SELECT eu.unique_id, e.name FROM employees e LEFT JOIN employeeuni eu ON e.id = eu.id;",
        "tables": [
          "employees",
          "employeeuni"
        ],
        "visible": {
          "employees": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "Alice"
              ],
              [
                7,
                "Bob"
              ],
              [
                11,
                "Meir"
              ],
              [
                90,
                "Winston"
              ],
              [
                3,
                "Jonathan"
              ]
            ]
          },
          "employeeuni": {
            "cols": [
              "id",
              "unique_id"
            ],
            "rows": [
              [
                3,
                1
              ],
              [
                11,
                2
              ],
              [
                90,
                3
              ]
            ]
          }
        },
        "hiddenKey": "joins-1378",
        "section": "WHERE & operators"
      },
      {
        "title": "Orders With Customers (INNER JOIN)",
        "lc": "LeetCode 175",
        "difficulty": "Easy",
        "task": "Show customer name and order amount for each order. Columns: name, amount.",
        "hint": "JOIN orders to customers ON customer_id = id.",
        "check": "SELECT c.name, o.amount FROM jorders o JOIN jcustomers c ON o.customer_id = c.id;",
        "tables": [
          "jorders",
          "jcustomers"
        ],
        "visible": {
          "jorders": {
            "cols": [
              "id",
              "customer_id",
              "amount"
            ],
            "rows": [
              [
                1,
                1,
                50
              ],
              [
                2,
                2,
                30
              ],
              [
                3,
                99,
                10
              ]
            ]
          },
          "jcustomers": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "Ana"
              ],
              [
                2,
                "Ben"
              ]
            ]
          }
        },
        "hiddenKey": "joins-175-2",
        "section": "JOIN basics"
      },
      {
        "title": "All Customers, Orders Maybe (LEFT JOIN)",
        "lc": "LeetCode 183",
        "difficulty": "Easy",
        "task": "Show every customer name and their order amount. Customers with no order show NULL amount.",
        "hint": "LEFT JOIN and keep all left rows.",
        "check": "SELECT c.name, o.amount FROM lcustomers c LEFT JOIN lorders o ON o.customer_id = c.id;",
        "tables": [
          "lcustomers",
          "lorders"
        ],
        "visible": {
          "lcustomers": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "Ana"
              ],
              [
                2,
                "Ben"
              ],
              [
                3,
                "Cy"
              ]
            ]
          },
          "lorders": {
            "cols": [
              "id",
              "customer_id",
              "amount"
            ],
            "rows": [
              [
                1,
                1,
                50
              ]
            ]
          }
        },
        "hiddenKey": "joins-183-2",
        "section": "JOIN basics"
      },
      {
        "title": "Product Price Join",
        "lc": "LeetCode 1378",
        "difficulty": "Easy",
        "task": "Show product name and price from sales joined to products. Columns: name, price.",
        "hint": "JOIN sales to products ON product_id = id.",
        "check": "SELECT p.name, p.price FROM sprod s JOIN prodprice p ON s.product_id = p.id;",
        "tables": [
          "sprod",
          "prodprice"
        ],
        "visible": {
          "sprod": {
            "cols": [
              "id",
              "product_id"
            ],
            "rows": [
              [
                1,
                1
              ],
              [
                2,
                2
              ]
            ]
          },
          "prodprice": {
            "cols": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                1,
                "Pen",
                5
              ],
              [
                2,
                "Book",
                20
              ]
            ]
          }
        },
        "hiddenKey": "joins-1378-2",
        "section": "JOIN basics"
      }
    ]
  },
  {
    "id": "set-operators",
    "definition": "Set operators combine complete query results. UNION keeps distinct rows from either result, INTERSECT keeps shared rows, and EXCEPT keeps rows only in the first result.",
    "mistake": "Columns line up by position. Select the same number of columns in the same order. Use UNION ALL to keep duplicates.",
    "title": "Set Operators",
    "description": "UNION, INTERSECT, EXCEPT",
    "totalCoding": 4,
    "lessons": [
      {
        "title": "Set Operators",
        "description": "Set operators join the results of two queries. UNION puts rows together and removes duplicates. INTERSECT keeps rows in both results. EXCEPT keeps rows only in the first result.",
        "explanationPoints": [
          "UNION puts two result sets together and removes duplicate rows.",
          "INTERSECT keeps only rows that are in both results.",
          "EXCEPT keeps rows from the first result that are not in the second."
        ],
        "exampleQuery": "SELECT city FROM students\nUNION\nSELECT dept FROM courses;"
      }
    ],
    "items": [
      {
        "id": "union",
        "title": "UNION",
        "short": "Combine and remove duplicates.",
        "explanation": "UNION puts rows from two SELECTs together. Duplicate rows are removed from the final result. Both SELECTs must have the same number of columns.",
        "whereToUse": "Use UNION when the answer needs values from two queries in one list.",
        "exampleQuery": "SELECT city FROM students\nUNION\nSELECT dept FROM courses;",
        "exampleNote": "Cities and departments appear together, once each."
      },
      {
        "id": "intersect",
        "title": "INTERSECT",
        "short": "Rows in both results.",
        "explanation": "INTERSECT keeps only rows that appear in both SELECT results. Rows present in only one result are removed.",
        "whereToUse": "Use INTERSECT for common values, like cities present in both tables.",
        "exampleQuery": "SELECT city FROM students\nINTERSECT\nSELECT city FROM students WHERE gpa >= 3.5;",
        "exampleNote": "Only cities that have a high-GPA student are returned."
      },
      {
        "id": "except",
        "title": "EXCEPT",
        "short": "Rows only in the first result.",
        "explanation": "EXCEPT keeps rows from the first SELECT that are not in the second SELECT. It is like removing the second result from the first.",
        "whereToUse": "Use EXCEPT to find values in one table but missing in another.",
        "exampleQuery": "SELECT city FROM students\nEXCEPT\nSELECT city FROM students WHERE gpa >= 3.5;",
        "exampleNote": "Cities with no high-GPA student are returned."
      },
      {
        "id": "set-rules",
        "title": "Set Rules",
        "short": "Same columns in both sides.",
        "explanation": "Both sides of a set operator must return the same number of columns. Column order must match. Data types should also match.",
        "whereToUse": "Check column counts first when a set operator query gives an error.",
        "exampleQuery": "SELECT name FROM students\nUNION\nSELECT title FROM courses;",
        "exampleNote": "Names and course titles are combined into one list."
      }
    ],
    "practiceQuestions": [
      {
        "title": "1965. Employees With Missing Information",
        "lc": "LeetCode 1965",
        "difficulty": "Easy",
        "task": "Show employee_id of employees missing from Employees or Salaries. Use one UNION-style list, no duplicates.",
        "hint": "UNION of two anti-join parts, or UNION of... Simplest: SELECT employee_id FROM Employees EXCEPT SELECT employee_id FROM Salaries, UNION the reverse. Or a FULL idea: UNION SELECT ... LEFT JOIN ... IS NULL both ways.",
        "check": "SELECT employee_id FROM emp1965 WHERE employee_id NOT IN (SELECT employee_id FROM sal1965) UNION SELECT employee_id FROM sal1965 WHERE employee_id NOT IN (SELECT employee_id FROM emp1965);",
        "tables": [
          "emp1965",
          "Salaries"
        ],
        "visible": {
          "emp1965": {
            "cols": [
              "employee_id",
              "name"
            ],
            "rows": [
              [
                2,
                "Crew"
              ],
              [
                4,
                "Hoffman"
              ]
            ]
          },
          "sal1965": {
            "cols": [
              "employee_id",
              "salary"
            ],
            "rows": [
              [
                2,
                10000
              ],
              [
                1,
                50000
              ]
            ]
          }
        },
        "hiddenKey": "set-operators-1965",
        "section": "Set operations"
      },
      {
        "title": "Names From Two Tables (UNION)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show all names from both tables, no repeats. One column: name.",
        "hint": "SELECT name FROM seta UNION SELECT name FROM setb.",
        "check": "SELECT name FROM seta UNION SELECT name FROM setb;",
        "tables": [
          "seta",
          "setb"
        ],
        "visible": {
          "seta": {
            "cols": [
              "name"
            ],
            "rows": [
              [
                "Ana"
              ],
              [
                "Ben"
              ]
            ]
          },
          "setb": {
            "cols": [
              "name"
            ],
            "rows": [
              [
                "Ben"
              ],
              [
                "Cy"
              ]
            ]
          }
        },
        "hiddenKey": "set-operators-p",
        "section": "Set operations"
      },
      {
        "title": "Only In First (EXCEPT)",
        "lc": "Practice",
        "difficulty": "Medium",
        "task": "Show names that are in first_table but not in second_table.",
        "hint": "SELECT name FROM setc EXCEPT SELECT name FROM setd.",
        "check": "SELECT name FROM setc EXCEPT SELECT name FROM setd;",
        "tables": [
          "setc",
          "setd"
        ],
        "visible": {
          "setc": {
            "cols": [
              "name"
            ],
            "rows": [
              [
                "Ana"
              ],
              [
                "Ben"
              ],
              [
                "Cy"
              ]
            ]
          },
          "setd": {
            "cols": [
              "name"
            ],
            "rows": [
              [
                "Ben"
              ]
            ]
          }
        },
        "hiddenKey": "set-operators-p-2",
        "section": "Set operations"
      }
    ]
  },
  {
    "id": "subqueries",
    "definition": "A subquery is a query inside another query. The inner query can supply a single comparison value, a list of matches, or an entire table.",
    "mistake": "Use IN when the inner query can return several matching values. For a single comparison, return one value such as AVG(gpa).",
    "title": "Subqueries",
    "description": "Query inside a query",
    "totalCoding": 5,
    "lessons": [
      {
        "title": "Subqueries",
        "description": "A subquery is a query inside another query. The inner query runs first. Its result helps the outer query filter rows.",
        "explanationPoints": [
          "Put the inner query in brackets, like (SELECT ... ).",
          "A subquery can give one value, like the average gpa.",
          "The outer query then compares each row with that value."
        ],
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa > (SELECT AVG(gpa) FROM students);"
      }
    ],
    "items": [
      {
        "id": "scalar",
        "title": "Scalar Subquery",
        "short": "One value from inner query.",
        "explanation": "A scalar subquery returns one value. The outer query compares each row with that one value. Example: compare GPA with the average GPA.",
        "whereToUse": "Use a scalar subquery for average, maximum, or minimum based filters.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa > (SELECT AVG(gpa) FROM students);",
        "exampleNote": "Only students above the average GPA are returned."
      },
      {
        "id": "in-sub",
        "title": "IN Subquery",
        "short": "Match a list from inner query.",
        "explanation": "An IN subquery returns a list of values. The outer query keeps rows whose value is in that list.",
        "whereToUse": "Use IN with a SELECT when the list comes from another table or filter.",
        "exampleQuery": "SELECT s.name\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nWHERE e.student_id IN (SELECT id FROM students WHERE gpa >= 3.5)\nLIMIT 5;",
        "exampleNote": "Only enrollments of high-GPA students are returned."
      },
      {
        "id": "from-sub",
        "title": "FROM Subquery",
        "short": "Inner result as a table.",
        "explanation": "A FROM subquery runs first and its result acts like a temporary table. The outer query then reads from that result.",
        "whereToUse": "Use a FROM subquery to group first, then filter or sort the grouped result.",
        "exampleQuery": "SELECT city, n\nFROM (SELECT city, COUNT(*) AS n FROM students GROUP BY city)\nORDER BY n DESC;",
        "exampleNote": "The inner query counts by city. The outer query sorts that result."
      },
      {
        "id": "nested-filter",
        "title": "Subquery Filter",
        "short": "Filter with another query.",
        "explanation": "A subquery can filter rows using a condition from a second query. This is useful when the filter value is not fixed in the question.",
        "whereToUse": "Use this pattern when the question says above average, top value, or in another table set.",
        "exampleQuery": "SELECT name, gpa\nFROM students\nWHERE gpa >= (SELECT AVG(gpa) FROM students);\n",
        "exampleNote": "Students at or above the average GPA are returned."
      }
    ],
    "practiceQuestions": [
      {
        "title": "Max Price Product (Subquery)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show the name of the most expensive product. Use a subquery with MAX(price). Show only name.",
        "hint": "WHERE price = (SELECT MAX(price) FROM subprods).",
        "check": "SELECT name FROM subprods WHERE price = (SELECT MAX(price) FROM subprods);",
        "tables": [
          "subprods"
        ],
        "visible": {
          "subprods": {
            "cols": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                1,
                "Pen",
                5
              ],
              [
                2,
                "Laptop",
                900
              ],
              [
                3,
                "Book",
                20
              ]
            ]
          }
        },
        "hiddenKey": "subqueries-maxprod1",
        "section": "Subquery patterns"
      },
      {
        "title": "Second Score (Subquery)",
        "lc": "Practice",
        "difficulty": "Medium",
        "task": "Find the second highest score in the scores table using a subquery. Show it as SecondScore. If there is no second highest score, show NULL.",
        "hint": "MAX(score) WHERE score < (SELECT MAX(score) FROM subscores2).",
        "check": "SELECT MAX(score) AS SecondScore FROM subscores2 WHERE score < (SELECT MAX(score) FROM subscores2);",
        "tables": [
          "subscores2"
        ],
        "visible": {
          "subscores2": {
            "cols": [
              "id",
              "score"
            ],
            "rows": [
              [
                1,
                90
              ],
              [
                2,
                80
              ],
              [
                3,
                80
              ],
              [
                4,
                70
              ]
            ]
          }
        },
        "hiddenKey": "subqueries-secondscore1",
        "section": "Subquery patterns"
      },
      {
        "title": "Above Average (Scalar)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show names whose score is above the average score.",
        "hint": "WHERE score > (SELECT AVG(score) FROM subscores).",
        "check": "SELECT name FROM subscores WHERE score > (SELECT AVG(score) FROM subscores);",
        "tables": [
          "subscores"
        ],
        "visible": {
          "subscores": {
            "cols": [
              "id",
              "name",
              "score"
            ],
            "rows": [
              [
                1,
                "Ana",
                90
              ],
              [
                2,
                "Ben",
                50
              ],
              [
                3,
                "Cy",
                70
              ]
            ]
          }
        },
        "hiddenKey": "subqueries-p",
        "section": "Subquery patterns"
      },
      {
        "title": "In Subquery (IN)",
        "lc": "LeetCode 183",
        "difficulty": "Easy",
        "task": "Show customer names who have at least one order.",
        "hint": "WHERE id IN (SELECT customer_id FROM suborders).",
        "check": "SELECT name FROM subcust WHERE id IN (SELECT customer_id FROM suborders);",
        "tables": [
          "subcust",
          "suborders"
        ],
        "visible": {
          "subcust": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "Ana"
              ],
              [
                2,
                "Ben"
              ]
            ]
          },
          "suborders": {
            "cols": [
              "id",
              "customer_id"
            ],
            "rows": [
              [
                1,
                1
              ]
            ]
          }
        },
        "hiddenKey": "subqueries-183",
        "section": "Subquery patterns"
      }
    ]
  },
  {
    "id": "single-row-functions",
    "definition": "A single-row function changes one value at a time. UPPER(name) capitalizes each name while keeping the same number of result rows.",
    "mistake": "Rounding before sorting may create ties. Sort by the original value and round only the displayed column.",
    "title": "Single Row Functions",
    "description": "UPPER, LOWER, LENGTH, ROUND",
    "totalCoding": 4,
    "lessons": [
      {
        "title": "Single Row Functions",
        "description": "A single row function works on one row at a time and returns one value for that row. UPPER and LOWER change text case. LENGTH counts characters. ROUND rounds a number.",
        "explanationPoints": [
          "UPPER(name) makes text all big letters. LOWER(name) makes it small.",
          "LENGTH(name) counts the characters in the text.",
          "ROUND(gpa, 1) rounds a number to one decimal place."
        ],
        "exampleQuery": "SELECT UPPER(name) AS name, LENGTH(name) AS len, ROUND(gpa, 1) AS gpa\nFROM students\nLIMIT 5;"
      }
    ],
    "items": [
      {
        "id": "upper",
        "title": "UPPER()",
        "short": "Text to big letters.",
        "explanation": "UPPER converts text to upper case. It works on one row at a time and returns one value for that row.",
        "whereToUse": "Use UPPER to clean names or codes for display or comparison.",
        "exampleQuery": "SELECT UPPER(name) AS name\nFROM students\nLIMIT 5;",
        "exampleNote": "Names are shown in big letters."
      },
      {
        "id": "lower",
        "title": "LOWER()",
        "short": "Text to small letters.",
        "explanation": "LOWER converts text to lower case. Like UPPER, it works row by row.",
        "whereToUse": "Use LOWER when output format needs small letters or email style text.",
        "exampleQuery": "SELECT LOWER(name) AS name\nFROM students\nLIMIT 5;",
        "exampleNote": "Names are shown in small letters."
      },
      {
        "id": "length",
        "title": "LENGTH()",
        "short": "Count characters.",
        "explanation": "LENGTH counts characters in text, including spaces. The result is a number for each row.",
        "whereToUse": "Use LENGTH to find long names, long tweets, or text meeting a length rule.",
        "exampleQuery": "SELECT name, LENGTH(name) AS len\nFROM students\nORDER BY len DESC;",
        "exampleNote": "Longer names come first."
      },
      {
        "id": "round",
        "title": "ROUND()",
        "short": "Round a decimal number.",
        "explanation": "ROUND reduces decimal places. ROUND(gpa, 1) keeps one decimal. ROUND(gpa, 0) gives a whole number.",
        "whereToUse": "Use ROUND for clean report values like GPA, price, or percentage.",
        "exampleQuery": "SELECT name, ROUND(gpa, 1) AS gpa\nFROM students;",
        "exampleNote": "GPA values are rounded to one decimal place."
      },
      {
        "id": "concat",
        "title": "CONCAT()",
        "short": "Join text together.",
        "explanation": "CONCAT joins text values into one text value. You can join columns and fixed words in one expression.",
        "whereToUse": "Use CONCAT to build a full label, like name with city in one column.",
        "exampleQuery": "SELECT CONCAT(name, ' - ', city) AS label\nFROM students\nLIMIT 5;",
        "exampleNote": "label shows name and city in one text column."
      }
    ],
    "practiceQuestions": [
      {
        "title": "City Upper (UPPER)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show each city in UPPER case. Show id and city. Column names: id, city.",
        "hint": "UPPER(city) AS city.",
        "check": "SELECT id, UPPER(city) AS city FROM citynames;",
        "tables": [
          "citynames"
        ],
        "visible": {
          "citynames": {
            "cols": [
              "id",
              "city"
            ],
            "rows": [
              [
                1,
                "delhi"
              ],
              [
                2,
                "Mumbai"
              ],
              [
                3,
                "pune"
              ]
            ]
          }
        },
        "hiddenKey": "single-row-functions-cityupper1",
        "section": "String functions"
      },
      {
        "title": "Long Names Only (LENGTH)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show names that are longer than 4 letters. Show only name. Use LENGTH(name).",
        "hint": "WHERE LENGTH(name) > 4.",
        "check": "SELECT name FROM shopnames WHERE LENGTH(name) > 4;",
        "tables": [
          "shopnames"
        ],
        "visible": {
          "shopnames": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "Al"
              ],
              [
                2,
                "Priya"
              ],
              [
                3,
                "Raj"
              ],
              [
                4,
                "Sneha"
              ]
            ]
          }
        },
        "hiddenKey": "single-row-functions-longnames1",
        "section": "String functions"
      },
      {
        "title": "Upper Names (UPPER)",
        "lc": "LeetCode 1667",
        "difficulty": "Easy",
        "task": "Show user_id and name in UPPER case. Name column stays user_id, name.",
        "hint": "UPPER(name) AS name.",
        "check": "SELECT user_id, UPPER(name) AS name FROM upusers;",
        "tables": [
          "upusers"
        ],
        "visible": {
          "upusers": {
            "cols": [
              "user_id",
              "name"
            ],
            "rows": [
              [
                1,
                "ana"
              ],
              [
                2,
                "ben"
              ]
            ]
          }
        },
        "hiddenKey": "single-row-functions-1667-2",
        "section": "String functions"
      },
      {
        "title": "Name Length (LENGTH)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show name and its length as len. Show only names with length more than 3.",
        "hint": "LENGTH(name) AS len ... WHERE LENGTH(name) > 3.",
        "check": "SELECT name, LENGTH(name) AS len FROM lenusers WHERE LENGTH(name) > 3;",
        "tables": [
          "lenusers"
        ],
        "visible": {
          "lenusers": {
            "cols": [
              "id",
              "name"
            ],
            "rows": [
              [
                1,
                "Al"
              ],
              [
                2,
                "Ana"
              ],
              [
                3,
                "Benjamin"
              ]
            ]
          }
        },
        "hiddenKey": "single-row-functions-p",
        "section": "String functions"
      },
      {
        "title": "Round Prices (ROUND)",
        "lc": "Practice",
        "difficulty": "Easy",
        "task": "Show name and price rounded to 0 decimal places as price.",
        "hint": "ROUND(price, 0) AS price.",
        "check": "SELECT name, ROUND(price, 0) AS price FROM roundprods;",
        "tables": [
          "roundprods"
        ],
        "visible": {
          "roundprods": {
            "cols": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                1,
                "Pen",
                5.4
              ],
              [
                2,
                "Book",
                20.6
              ]
            ]
          }
        },
        "hiddenKey": "single-row-functions-p-2",
        "section": "String functions"
      }
    ]
  }
];
  global.SQLTopics = { topics: topics };
})(window);

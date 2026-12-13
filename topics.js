/* Topics data for Learn & Practice.
   To add practice questions later, fill practiceQuestions for a topic.
   A question can use: { title, task, exampleQuery } or { name, task, query }.
   practiceQuestions stays empty on purpose for now. */
(function (global) {
  var topics = [
    {
      id: 'operators',
      title: 'Operators',
      description: 'Compare, filter and combine conditions',
      totalCoding: 9,
      lessons: [{
        title: 'Operators',
        description: 'Operators test values. SQL keeps a row only when the test is true. Pick one operator card below to learn it.',
        explanationPoints: [
          'Each card shows one operator.',
          'Each card has one SQL example.',
          'Open a card, read it, then try the query in playground.'
        ],
        whereToUse: 'Use operators in WHERE, HAVING, CASE WHEN and JOIN ON.',
        exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa >= 3.5 AND city != 'Leeds'\nORDER BY gpa DESC;",
        exampleNote: 'This example uses two operators together: >= and != with AND.'
      }],
      items: [
        {
          id: 'eq',
          title: '= (Equal)',
          short: 'Check if two values are the same.',
          explanation: '= checks if a value is equal to another value. If they are the same, SQL keeps the row.',
          whereToUse: "Use = when you want one exact value. Example: one city, one id, one name.",
          exampleQuery: "SELECT name, city\nFROM students\nWHERE city = 'Bristol';",
          exampleNote: "This query keeps only students from Bristol."
        },
        {
          id: 'gte',
          title: '>= (Greater than or equal)',
          short: 'Check if a number is the same or bigger.',
          explanation: '>= keeps rows where the value is greater than or equal to the number you give.',
          whereToUse: 'Use >= for marks, age, price, GPA, or any minimum value.',
          exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa >= 3.5;",
          exampleNote: 'This query keeps students with GPA 3.5 or more.'
        },
        {
          id: 'neq',
          title: '!= (Not equal)',
          short: 'Check if two values are different.',
          explanation: '!= keeps rows when the value is not the same as the value you give.',
          whereToUse: 'Use != when you want to remove one value from the result.',
          exampleQuery: "SELECT name, city\nFROM students\nWHERE city != 'Leeds';",
          exampleNote: 'This query keeps students who are not from Leeds.'
        },
        {
          id: 'and',
          title: 'AND',
          short: 'All conditions must be true.',
          explanation: 'AND joins two tests. SQL keeps the row only when both tests are true.',
          whereToUse: 'Use AND when you need more than one filter at the same time.',
          exampleQuery: "SELECT name, city, gpa\nFROM students\nWHERE city = 'Bristol' AND gpa >= 3.5;",
          exampleNote: 'This query keeps students who are from Bristol and also have GPA 3.5 or more.'
        },
        {
          id: 'or',
          title: 'OR',
          short: 'At least one condition must be true.',
          explanation: 'OR joins two tests. SQL keeps the row when any one test is true.',
          whereToUse: 'Use OR when more than one value is acceptable.',
          exampleQuery: "SELECT name, city\nFROM students\nWHERE city = 'Bristol' OR city = 'York';",
          exampleNote: 'This query keeps students from Bristol or York.'
        },
        {
          id: 'between',
          title: 'BETWEEN',
          short: 'Check a value inside a range.',
          explanation: 'BETWEEN checks if a value is inside a range. It includes the start and end values.',
          whereToUse: 'Use BETWEEN for ranges like GPA 3.0 to 3.8, age 18 to 25, or dates.',
          exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa BETWEEN 3.0 AND 3.8;",
          exampleNote: 'This query keeps students whose GPA is from 3.0 to 3.8, including both.'
        },
        {
          id: 'in',
          title: 'IN',
          short: 'Check if a value is in a list.',
          explanation: 'IN checks a value against a list. SQL keeps the row when the value matches any item in the list.',
          whereToUse: 'Use IN when you have many exact values. It is cleaner than many OR conditions.',
          exampleQuery: "SELECT name, city\nFROM students\nWHERE city IN ('Bristol', 'York');",
          exampleNote: 'This query keeps students from Bristol or York.'
        },
        {
          id: 'like',
          title: 'LIKE',
          short: 'Check a text pattern.',
          explanation: "LIKE checks text pattern. % means any number of characters. 'A%' means text that starts with A.",
          whereToUse: 'Use LIKE when you do not know the full text. Example: names starting with A, emails ending with gmail.com.',
          exampleQuery: "SELECT name\nFROM students\nWHERE name LIKE 'A%';",
          exampleNote: "This query keeps names that start with A."
        },
        {
          id: 'is-null',
          title: 'IS NULL',
          short: 'Check missing value.',
          explanation: 'NULL means no value. SQL cannot compare NULL with =. Use IS NULL to find missing values.',
          whereToUse: 'Use IS NULL when a column can be empty, like phone number, grade, or email.',
          exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa IS NULL;",
          exampleNote: 'This query looks for students with no GPA value. If no row comes, it means every student has a GPA.'
        }
      ],
      practiceQuestions: [
        {
          "title": "584. Find Customer Referee",
          "lc": "LeetCode 584",
          "difficulty": "Easy",
          "task": "Find the names of customers whose referee_id is not 2, plus customers whose referee_id is NULL. Show only name.",
          "hint": "id = 2 does not cover NULL. Use referee_id IS NULL OR referee_id != 2, or referee_id <> 2 OR referee_id IS NULL.",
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
          "hidden": [
            {
              "label": "Hidden · other referees",
              "tables": {
                "customer": {
                  "cols": [
                    "id",
                    "name",
                    "referee_id"
                  ],
                  "rows": [
                    [
                      1,
                      "Ana",
                      null
                    ],
                    [
                      2,
                      "Ben",
                      3
                    ],
                    [
                      3,
                      "Cy",
                      2
                    ],
                    [
                      4,
                      "Dee",
                      1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · all point to 2",
              "tables": {
                "customer": {
                  "cols": [
                    "id",
                    "name",
                    "referee_id"
                  ],
                  "rows": [
                    [
                      10,
                      "Eve",
                      2
                    ],
                    [
                      11,
                      "Fay",
                      2
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · no match",
              "tables": {
                "patients": {
                  "cols": [
                    "patient_id",
                    "patient_name",
                    "conditions"
                  ],
                  "rows": [
                    [
                      1,
                      "Kim",
                      "FLU"
                    ],
                    [
                      2,
                      "Lee",
                      "COLD"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · starts with DIAB1",
              "tables": {
                "patients": {
                  "cols": [
                    "patient_id",
                    "patient_name",
                    "conditions"
                  ],
                  "rows": [
                    [
                      7,
                      "Mia",
                      "DIAB1X"
                    ],
                    [
                      8,
                      "Noa",
                      "XDIAB1"
                    ],
                    [
                      9,
                      "Ola",
                      "DIAB100"
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · one row",
              "tables": {
                "salary": {
                  "cols": [
                    "id",
                    "name",
                    "sex",
                    "salary"
                  ],
                  "rows": [
                    [
                      9,
                      "Zed",
                      "f",
                      900
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · all f",
              "tables": {
                "salary": {
                  "cols": [
                    "id",
                    "name",
                    "sex",
                    "salary"
                  ],
                  "rows": [
                    [
                      5,
                      "E",
                      "f",
                      100
                    ],
                    [
                      6,
                      "F",
                      "f",
                      200
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · boundary area",
              "tables": {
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
                      "Tiny",
                      "Asia",
                      100,
                      1000,
                      1
                    ],
                    [
                      "Wide",
                      "Asia",
                      3000000,
                      10,
                      1
                    ],
                    [
                      "Pop",
                      "Asia",
                      10,
                      25000000,
                      1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · none big",
              "tables": {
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
                      "Small",
                      "Asia",
                      10,
                      10,
                      1
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'aggregate',
      title: 'Aggregate',
      description: 'COUNT, SUM, AVG, MIN, MAX',
      totalCoding: 8,
      lessons: [{
        title: 'Aggregate',
        description: 'Aggregate functions join many rows into one number. COUNT counts rows. SUM adds values. AVG finds the middle value. MIN and MAX find the smallest and biggest value.',
        explanationPoints: [
          'COUNT(*) counts rows in a group.',
          'SUM, AVG, MIN and MAX work on number columns.',
          'Give a clear name with AS, like AVG(gpa) AS avg_gpa.'
        ],
        exampleQuery: "SELECT city, COUNT(*) AS n, AVG(gpa) AS avg_gpa\nFROM students\nGROUP BY city;"
      }],
      items: [
        {
          id: "count-star",
          title: "COUNT(*)",
          short: "Count all rows in a group.",
          explanation: "COUNT(*) counts every row in the group, even when a column value is missing. SQL does not look at any column value here. Use it when the question asks: how many rows are there?",
          whereToUse: "Use COUNT(*) for total counts per city, per course, or per group in GROUP BY and HAVING.",
          exampleQuery: "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city;",
          exampleNote: "Result has one row per city. n is the number of students in that city."
        },
        {
          id: "count-col",
          title: "COUNT(column)",
          short: "Count rows where the value exists.",
          explanation: "COUNT(column) counts only rows where that column is not NULL. If a value is missing, SQL skips that row in the count. Use this when missing values should not be counted.",
          whereToUse: "Use COUNT(grade) when some grades can be missing. Use COUNT(*) when every row must count.",
          exampleQuery: "SELECT COUNT(gpa) AS gpa_count\nFROM students;",
          exampleNote: "All 8 students have a GPA, so the count is 8."
        },
        {
          id: "sum",
          title: "SUM()",
          short: "Add number values together.",
          explanation: "SUM adds number values in a group and gives one total. Text columns cannot be summed. Give the result a clear name with AS.",
          whereToUse: "Use SUM for total marks, total price, or total quantity in a group.",
          exampleQuery: "SELECT SUM(gpa) AS total_gpa\nFROM students;",
          exampleNote: "total_gpa is the sum of all GPA values."
        },
        {
          id: "avg",
          title: "AVG()",
          short: "Find the average value.",
          explanation: "AVG adds the values and divides by the count. The result can be a decimal number. SQL ignores NULL values in AVG.",
          whereToUse: "Use AVG for average GPA, average price, or average marks.",
          exampleQuery: "SELECT city, AVG(gpa) AS avg_gpa\nFROM students\nGROUP BY city;",
          exampleNote: "avg_gpa is the average GPA for each city."
        },
        {
          id: "min",
          title: "MIN()",
          short: "Find the smallest value.",
          explanation: "MIN gives the smallest value in the group. It works for numbers, text, and dates. The result is only one value.",
          whereToUse: "Use MIN for lowest price, earliest date, or weakest score.",
          exampleQuery: "SELECT MIN(gpa) AS lowest_gpa\nFROM students;",
          exampleNote: "lowest_gpa is the smallest GPA value."
        },
        {
          id: "max",
          title: "MAX()",
          short: "Find the biggest value.",
          explanation: "MAX gives the biggest value in the group. Like MIN, it returns one value for the whole table or group.",
          whereToUse: "Use MAX for highest price, latest date, or top score.",
          exampleQuery: "SELECT MAX(gpa) AS highest_gpa\nFROM students;",
          exampleNote: "highest_gpa is the biggest GPA value."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · one player",
              "tables": {
                "activity": {
                  "cols": [
                    "player_id",
                    "device_id",
                    "event_date",
                    "games_played"
                  ],
                  "rows": [
                    [
                      7,
                      1,
                      "2020-01-02",
                      3
                    ],
                    [
                      7,
                      1,
                      "2020-01-01",
                      2
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · same date",
              "tables": {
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
                      1,
                      "2019-05-05",
                      1
                    ],
                    [
                      1,
                      2,
                      "2019-05-05",
                      2
                    ],
                    [
                      2,
                      1,
                      "2019-01-01",
                      1
                    ]
                  ]
                }
              }
            }
          ]
        },
        {
          "title": "620. Not Boring Movies",
          "lc": "LeetCode 620",
          "difficulty": "Easy",
          "task": "Find movies with odd id and description not 'boring'. Show id, movie, description, rating. Sort by rating descending.",
          "hint": "id % 2 = 1 AND description != 'boring'. Modulo % checks odd/even. Then ORDER BY rating DESC.",
          "check": "SELECT id, movie, description, rating FROM cinema WHERE id % 2 = 1 AND description != 'boring' ORDER BY rating DESC;",
          "tables": [
            "cinema"
          ],
          "visible": {
            "cinema": {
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
                  "fiction",
                  8.5
                ],
                [
                  3,
                  "Ice song",
                  "Fantacy",
                  8.6
                ],
                [
                  4,
                  "House card",
                  "Interesting",
                  9.1
                ],
                [
                  5,
                  "gold desert",
                  "boring",
                  9.9
                ],
                [
                  6,
                  "Lost world again",
                  "boring",
                  7.3
                ],
                [
                  7,
                  "Inception again",
                  "amazing",
                  9.0
                ]
              ]
            }
          },
          "hidden": [
            {
              "label": "Hidden · even boring",
              "tables": {
                "cinema": {
                  "cols": [
                    "id",
                    "movie",
                    "description",
                    "rating"
                  ],
                  "rows": [
                    [
                      2,
                      "Even",
                      "boring",
                      9.0
                    ],
                    [
                      4,
                      "Even2",
                      "nice",
                      1.0
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · order matters",
              "tables": {
                "cinema": {
                  "cols": [
                    "id",
                    "movie",
                    "description",
                    "rating"
                  ],
                  "rows": [
                    [
                      1,
                      "Low",
                      "ok",
                      1.0
                    ],
                    [
                      3,
                      "High",
                      "ok",
                      9.9
                    ],
                    [
                      5,
                      "Mid",
                      "ok",
                      5.0
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · clear winner",
              "tables": {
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
                      9,
                      1,
                      "2019-01-01",
                      100
                    ],
                    [
                      2,
                      8,
                      1,
                      "2019-01-01",
                      1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · tie",
              "tables": {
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
                      2,
                      1,
                      "2019-01-01",
                      10
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'order-by',
      title: 'Order By',
      description: 'Sort results the right way',
      totalCoding: 4,
      lessons: [{
        title: 'Order By',
        description: 'ORDER BY sorts the result rows. DESC sorts big to small. ASC sorts small to big. LIMIT keeps only the first rows after sorting.',
        explanationPoints: [
          'ORDER BY gpa DESC puts the highest gpa first.',
          'You can sort by two columns, like ORDER BY gpa DESC, name ASC.',
          'Add LIMIT to keep only the top rows.'
        ],
        exampleQuery: "SELECT name, gpa\nFROM students\nORDER BY gpa DESC, name ASC\nLIMIT 3;"
      }],
      items: [
        {
          id: "asc",
          title: "ORDER BY ASC",
          short: "Small to big order.",
          explanation: "ASC means ascending order. Numbers go from small to big. Text goes from A to Z.",
          whereToUse: "Use ASC when the question says oldest first, cheapest first, or A to Z.",
          exampleQuery: "SELECT name, gpa\nFROM students\nORDER BY gpa ASC;",
          exampleNote: "The student with the lowest GPA comes first."
        },
        {
          id: "desc",
          title: "ORDER BY DESC",
          short: "Big to small order.",
          explanation: "DESC means descending order. Numbers go from big to small. Text goes from Z to A.",
          whereToUse: "Use DESC for top scorers, newest dates, or highest price first.",
          exampleQuery: "SELECT name, gpa\nFROM students\nORDER BY gpa DESC;",
          exampleNote: "The student with the highest GPA comes first."
        },
        {
          id: "multi",
          title: "Multiple Columns",
          short: "Sort by two columns.",
          explanation: "You can sort by more than one column. SQL first sorts by the first column. If values tie, SQL then sorts by the next column.",
          whereToUse: "Use this when two students have the same GPA and you want a clean order by name.",
          exampleQuery: "SELECT name, gpa\nFROM students\nORDER BY gpa DESC, name ASC;",
          exampleNote: "Higher GPA comes first. On a GPA tie, name A to Z comes first."
        },
        {
          id: "topn",
          title: "ORDER BY + LIMIT",
          short: "Keep only the top rows.",
          explanation: "LIMIT keeps only the first rows after sorting. If you sort DESC and add LIMIT 3, you get the top 3 rows.",
          whereToUse: "Use ORDER BY with LIMIT for top 3, top 5, or latest 10 questions.",
          exampleQuery: "SELECT name, gpa\nFROM students\nORDER BY gpa DESC\nLIMIT 3;",
          exampleNote: "Only the first 3 rows after sorting are returned."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · none",
              "tables": {
                "products": {
                  "cols": [
                    "product_id",
                    "low_fats",
                    "recyclable"
                  ],
                  "rows": [
                    [
                      7,
                      "Y",
                      "N"
                    ],
                    [
                      8,
                      "N",
                      "Y"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · all",
              "tables": {
                "products": {
                  "cols": [
                    "product_id",
                    "low_fats",
                    "recyclable"
                  ],
                  "rows": [
                    [
                      9,
                      "Y",
                      "Y"
                    ],
                    [
                      10,
                      "Y",
                      "Y"
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · no self view",
              "tables": {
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
                      1,
                      2,
                      "2019-01-01"
                    ],
                    [
                      2,
                      2,
                      3,
                      "2019-01-01"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · duplicates",
              "tables": {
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
                      5,
                      5,
                      "2019-01-01"
                    ],
                    [
                      2,
                      5,
                      5,
                      "2019-01-02"
                    ],
                    [
                      3,
                      9,
                      9,
                      "2019-01-01"
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'group-by',
      title: 'Group By',
      description: 'Group rows and filter groups',
      totalCoding: 8,
      lessons: [{
        title: 'Group By',
        description: 'GROUP BY puts rows with the same value into one group. COUNT, SUM and AVG then work on each group. HAVING filters the groups after they are made.',
        explanationPoints: [
          'GROUP BY city makes one group for each city.',
          'WHERE filters rows before grouping. HAVING filters groups after grouping.',
          'Show the group column and the aggregate together, with AS names.'
        ],
        exampleQuery: "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city\nHAVING COUNT(*) >= 2;"
      }],
      items: [
        {
          id: "group-basics",
          title: "GROUP BY Basics",
          short: "Rows with same value, one group.",
          explanation: "GROUP BY puts rows with the same value into one group. Bristol rows become one group. Leeds rows become another group.",
          whereToUse: "Use GROUP BY when the result needs one row per city, per course, or per category.",
          exampleQuery: "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city;",
          exampleNote: "There is one row for each city."
        },
        {
          id: "group-count",
          title: "GROUP BY + COUNT",
          short: "Count rows in each group.",
          explanation: "GROUP BY makes the groups. COUNT(*) then counts rows inside each group. The two parts work together.",
          whereToUse: "Use this for per-city count, per-course count, or per-department count questions.",
          exampleQuery: "SELECT dept, COUNT(*) AS n\nFROM courses\nGROUP BY dept;",
          exampleNote: "Each department row shows how many courses it has."
        },
        {
          id: "having",
          title: "HAVING Filter",
          short: "Filter after grouping.",
          explanation: "HAVING filters groups after GROUP BY makes them. It can test COUNT, SUM, or AVG of the group. WHERE cannot test group totals.",
          whereToUse: "Use HAVING when the condition is on a group total, like count more than 2.",
          exampleQuery: "SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city\nHAVING COUNT(*) >= 2;",
          exampleNote: "Only cities with at least 2 students are returned."
        },
        {
          id: "where-vs-having",
          title: "WHERE vs HAVING",
          short: "Row filter vs group filter.",
          explanation: "WHERE filters single rows before grouping. HAVING filters finished groups after grouping. Use WHERE for GPA or city. Use HAVING for count or average.",
          whereToUse: "Put row tests in WHERE. Put group tests in HAVING.",
          exampleQuery: "SELECT city, COUNT(*) AS n\nFROM students\nWHERE gpa >= 3.0\nGROUP BY city\nHAVING COUNT(*) >= 2;",
          exampleNote: "First rows with GPA 3.0 or more stay. Then groups with at least 2 rows stay."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · one dup",
              "tables": {
                "person_dup": {
                  "cols": [
                    "id",
                    "email"
                  ],
                  "rows": [
                    [
                      1,
                      "a@x.com"
                    ],
                    [
                      2,
                      "a@x.com"
                    ],
                    [
                      3,
                      "b@x.com"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · no dup",
              "tables": {
                "person_dup": {
                  "cols": [
                    "id",
                    "email"
                  ],
                  "rows": [
                    [
                      1,
                      "a@x.com"
                    ],
                    [
                      2,
                      "b@x.com"
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · same lead",
              "tables": {
                "daily1693": {
                  "cols": [
                    "date_id",
                    "make_name",
                    "lead_id",
                    "partner_id"
                  ],
                  "rows": [
                    [
                      "2021-01-01",
                      "kia",
                      1,
                      1
                    ],
                    [
                      "2021-01-01",
                      "kia",
                      1,
                      1
                    ],
                    [
                      "2021-01-01",
                      "kia",
                      2,
                      1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · two groups",
              "tables": {
                "daily1693": {
                  "cols": [
                    "date_id",
                    "make_name",
                    "lead_id",
                    "partner_id"
                  ],
                  "rows": [
                    [
                      "2021-01-01",
                      "audi",
                      1,
                      9
                    ],
                    [
                      "2021-01-02",
                      "audi",
                      5,
                      9
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · exactly 5",
              "tables": {
                "courses5": {
                  "cols": [
                    "student",
                    "class"
                  ],
                  "rows": [
                    [
                      "A",
                      "Art"
                    ],
                    [
                      "B",
                      "Art"
                    ],
                    [
                      "C",
                      "Art"
                    ],
                    [
                      "D",
                      "Art"
                    ],
                    [
                      "E",
                      "Art"
                    ],
                    [
                      "F",
                      "Gym"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · none reach 5",
              "tables": {
                "courses5": {
                  "cols": [
                    "student",
                    "class"
                  ],
                  "rows": [
                    [
                      "A",
                      "Art"
                    ],
                    [
                      "B",
                      "Gym"
                    ],
                    [
                      "C",
                      "Art"
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'case',
      title: 'Case',
      description: 'If-else logic inside SQL',
      totalCoding: 6,
      lessons: [{
        title: 'Case',
        description: 'CASE works like if, then, else. SQL tests each WHEN in order. The first true test gives the value. ELSE gives a value when no test is true.',
        explanationPoints: [
          'CASE WHEN tests a condition, then THEN gives the result.',
          'Use ELSE for the value when no WHEN test is true.',
          'End with END and give the column a name with AS.'
        ],
        exampleQuery: "SELECT name,\n  CASE WHEN gpa >= 3.5 THEN 'Excellent' ELSE 'Okay' END AS band\nFROM students;"
      }],
      items: [
        {
          id: "case-basic",
          title: "Basic CASE WHEN",
          short: "If, then, else in SQL.",
          explanation: "CASE tests conditions from top to bottom. The first true WHEN gives its THEN value. SQL then stops testing for that row.",
          whereToUse: "Use CASE to make a label or category column from a number value.",
          exampleQuery: "SELECT name,\n  CASE WHEN gpa >= 3.5 THEN 'Excellent' ELSE 'Okay' END AS band\nFROM students;",
          exampleNote: "Students with GPA 3.5 or more get band Excellent."
        },
        {
          id: "case-multi",
          title: "Multiple WHEN",
          short: "Many if conditions.",
          explanation: "You can write many WHEN lines. SQL checks them in order. Only the first true WHEN result is used for that row.",
          whereToUse: "Use this for grades: A, B, C, or for age bands and price bands.",
          exampleQuery: "SELECT name,\n  CASE\n    WHEN gpa >= 3.8 THEN 'A'\n    WHEN gpa >= 3.5 THEN 'B'\n    WHEN gpa >= 3.0 THEN 'C'\n    ELSE 'D'\n  END AS grade_band\nFROM students;",
          exampleNote: "Each student gets one grade band from the first matching WHEN."
        },
        {
          id: "case-else",
          title: "ELSE Fallback",
          short: "Value when no test is true.",
          explanation: "ELSE gives the value when no WHEN test is true. Without ELSE, SQL returns NULL for rows with no match.",
          whereToUse: "Always add ELSE when a row must never get a blank or NULL answer.",
          exampleQuery: "SELECT name,\n  CASE WHEN city = 'Bristol' THEN 'Home city' ELSE 'Other city' END AS label\nFROM students;",
          exampleNote: "Bristol students get Home city. All others get Other city."
        },
        {
          id: "case-band",
          title: "CASE for Bands",
          short: "Turn numbers into words.",
          explanation: "CASE is good for turning numbers into readable bands. The original number column stays. The new band column explains the number.",
          whereToUse: "Use bands for GPA levels, salary ranges, or risk levels in reports.",
          exampleQuery: "SELECT name, gpa,\n  CASE WHEN gpa >= 3.5 THEN 'High' WHEN gpa >= 3.0 THEN 'Medium' ELSE 'Low' END AS level\nFROM students;",
          exampleNote: "level shows High, Medium, or Low for each student."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · single",
              "tables": {
                "emp": {
                  "cols": [
                    "id",
                    "name",
                    "sex",
                    "salary"
                  ],
                  "rows": [
                    [
                      8,
                      "H",
                      "f",
                      800
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · mixed trio",
              "tables": {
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
                      "X",
                      "f",
                      1
                    ],
                    [
                      2,
                      "Y",
                      "m",
                      2
                    ],
                    [
                      3,
                      "Z",
                      "f",
                      3
                    ]
                  ]
                }
              }
            }
          ]
        },
        {
          "title": "1667. Fix Names in a Table (UPPER/LOWER via CASE)",
          "lc": "LeetCode 1667",
          "difficulty": "Easy",
          "task": "Fix names: first letter upper case, rest lower case. Show user_id and name ordered by user_id.",
          "hint": "UPPER(SUBSTR(name,1,1)) + LOWER(SUBSTR(name,2)). CONCAT joins them.",
          "check": "SELECT user_id, CONCAT(UPPER(SUBSTR(name, 1, 1)), LOWER(SUBSTR(name, 2))) AS name FROM users_fix ORDER BY user_id ASC;",
          "tables": [
            "users_fix"
          ],
          "visible": {
            "users_fix": {
              "cols": [
                "user_id",
                "name"
              ],
              "rows": [
                [
                  1,
                  "aLice"
                ],
                [
                  2,
                  "bOB"
                ]
              ]
            }
          },
          "hidden": [
            {
              "label": "Hidden · already fixed",
              "tables": {
                "users_fix": {
                  "cols": [
                    "user_id",
                    "name"
                  ],
                  "rows": [
                    [
                      3,
                      "Carol"
                    ],
                    [
                      4,
                      "dave"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · one letter",
              "tables": {
                "users_fix": {
                  "cols": [
                    "user_id",
                    "name"
                  ],
                  "rows": [
                    [
                      5,
                      "e"
                    ],
                    [
                      6,
                      "FG"
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'window',
      title: 'Window',
      description: 'OVER, PARTITION BY, running totals',
      totalCoding: 7,
      lessons: [{
        title: 'Window',
        description: 'A window function works inside a group, but rows stay separate. OVER says which rows form the window. PARTITION BY splits rows into windows.',
        explanationPoints: [
          'OVER() tells SQL where the window starts and ends.',
          'PARTITION BY makes one window for each group value.',
          'Unlike GROUP BY, window functions do not collapse rows.'
        ],
        exampleQuery: "SELECT name, city, gpa,\n  ROW_NUMBER() OVER (PARTITION BY city ORDER BY gpa DESC) AS r\nFROM students;"
      }],
      items: [
        {
          id: "row-number",
          title: "ROW_NUMBER()",
          short: "Number rows in order.",
          explanation: "ROW_NUMBER gives 1, 2, 3 to rows in the window order. Every row gets a different number, even on a tie. Rows stay separate.",
          whereToUse: "Use ROW_NUMBER to number a list or to pick the first row in each group.",
          exampleQuery: "SELECT name, gpa,\n  ROW_NUMBER() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
          exampleNote: "r is 1 for the highest GPA, 2 for the next, and so on."
        },
        {
          id: "rank",
          title: "RANK()",
          short: "Rank with gaps for ties.",
          explanation: "RANK gives the same rank to tied rows. After a tie, RANK skips numbers. Example ranks can be 1, 2, 2, 4.",
          whereToUse: "Use RANK when tied students should share the same rank.",
          exampleQuery: "SELECT name, gpa,\n  RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
          exampleNote: "Tied GPA values get the same rank."
        },
        {
          id: "partition",
          title: "PARTITION BY",
          short: "Window per group.",
          explanation: "PARTITION BY splits rows into windows by group value. Ranking restarts inside each group. Rows still stay separate.",
          whereToUse: "Use PARTITION BY city to rank students inside each city, not across all cities.",
          exampleQuery: "SELECT name, city, gpa,\n  RANK() OVER (PARTITION BY city ORDER BY gpa DESC) AS city_rank\nFROM students;",
          exampleNote: "city_rank starts from 1 again in each city."
        },
        {
          id: "running-sum",
          title: "Running Total",
          short: "SUM OVER ordered rows.",
          explanation: "SUM with OVER adds values row by row in window order. Each row shows the total up to that row. This is called a running total.",
          whereToUse: "Use a running total for cumulative sales, cumulative marks, or progress by date.",
          exampleQuery: "SELECT name, gpa,\n  SUM(gpa) OVER (ORDER BY name) AS running_total\nFROM students;",
          exampleNote: "running_total grows row by row in name order."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · duplicates",
              "tables": {
                "emp2": {
                  "cols": [
                    "id",
                    "salary"
                  ],
                  "rows": [
                    [
                      1,
                      300
                    ],
                    [
                      2,
                      300
                    ],
                    [
                      3,
                      200
                    ],
                    [
                      4,
                      100
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · only one salary",
              "tables": {
                "emp2": {
                  "cols": [
                    "id",
                    "salary"
                  ],
                  "rows": [
                    [
                      1,
                      500
                    ],
                    [
                      2,
                      500
                    ]
                  ]
                }
              }
            }
          ]
        },
        {
          "title": "178. Rank Scores",
          "lc": "LeetCode 178",
          "difficulty": "Medium",
          "task": "Rank scores descending. Show score and rank. Same scores get the same rank, with gaps after ties.",
          "hint": "DENSE_RANK gives no gaps; RANK gives gaps. Use RANK() OVER (ORDER BY score DESC).",
          "check": "SELECT score, RANK() OVER (ORDER BY score DESC) AS rank FROM scores;",
          "tables": [
            "scores"
          ],
          "visible": {
            "scores": {
              "cols": [
                "id",
                "score"
              ],
              "rows": [
                [
                  1,
                  3.5
                ],
                [
                  2,
                  3.65
                ],
                [
                  3,
                  4.0
                ],
                [
                  4,
                  85
                ],
                [
                  5,
                  90
                ],
                [
                  6,
                  95
                ]
              ]
            }
          },
          "hidden": [
            {
              "label": "Hidden · all tied",
              "tables": {
                "scores": {
                  "cols": [
                    "id",
                    "score"
                  ],
                  "rows": [
                    [
                      1,
                      10
                    ],
                    [
                      2,
                      10
                    ],
                    [
                      3,
                      10
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · two tied",
              "tables": {
                "scores": {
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
                      90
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
              }
            }
          ]
        }
      ]
    },
    {
      id: 'ranking',
      title: 'Ranking',
      description: 'ROW_NUMBER, RANK, DENSE_RANK',
      totalCoding: 7,
      lessons: [{
        title: 'Ranking',
        description: 'Ranking functions give a number rank to each row. ROW_NUMBER gives 1, 2, 3 with no gaps. RANK gives the same rank for ties, then skips numbers.',
        explanationPoints: [
          'ROW_NUMBER() numbers rows one by one, even for ties.',
          'RANK() gives tied rows the same rank, then skips the next numbers.',
          'ORDER BY inside OVER() decides who gets rank 1.'
        ],
        exampleQuery: "SELECT name, gpa,\n  RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;"
      }],
      items: [
        {
          id: "rn",
          title: "ROW_NUMBER",
          short: "1, 2, 3 with no ties.",
          explanation: "ROW_NUMBER numbers rows one by one. Tied rows still get different numbers. The number depends only on row order.",
          whereToUse: "Use ROW_NUMBER when you need a clean list number for every row.",
          exampleQuery: "SELECT name, gpa,\n  ROW_NUMBER() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
          exampleNote: "No two rows share the same r value."
        },
        {
          id: "rank2",
          title: "RANK",
          short: "Same rank for ties, then skip.",
          explanation: "RANK gives tied rows the same rank. The next rank skips numbers after the tie.",
          whereToUse: "Use RANK for exam ranks where tied students share a position.",
          exampleQuery: "SELECT name, gpa,\n  RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
          exampleNote: "Equal GPA values share the same rank."
        },
        {
          id: "dense",
          title: "DENSE_RANK",
          short: "Same rank for ties, no skip.",
          explanation: "DENSE_RANK gives tied rows the same rank. But it does not skip numbers after a tie. Ranks stay continuous: 1, 2, 2, 3.",
          whereToUse: "Use DENSE_RANK when you want ranks without gaps.",
          exampleQuery: "SELECT name, gpa,\n  DENSE_RANK() OVER (ORDER BY gpa DESC) AS r\nFROM students;",
          exampleNote: "Equal GPA values share a rank, and the next rank does not skip."
        },
        {
          id: "rank-group",
          title: "Rank Per Group",
          short: "Ranking inside each group.",
          explanation: "PARTITION BY restarts ranking inside each group. Each city, class, or category gets its own ranks.",
          whereToUse: "Use this for topper in each city or rank in each class questions.",
          exampleQuery: "SELECT name, city, gpa,\n  ROW_NUMBER() OVER (PARTITION BY city ORDER BY gpa DESC) AS r\nFROM students;",
          exampleNote: "r is the rank inside the student's own city."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · tie at top",
              "tables": {
                "Employee": {
                  "cols": [
                    "id",
                    "salary"
                  ],
                  "rows": [
                    [
                      1,
                      300
                    ],
                    [
                      2,
                      300
                    ],
                    [
                      3,
                      200
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · one row",
              "tables": {
                "Employee": {
                  "cols": [
                    "id",
                    "salary"
                  ],
                  "rows": [
                    [
                      1,
                      42
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · tie on top",
              "tables": {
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
                      "A",
                      100,
                      1
                    ],
                    [
                      2,
                      "B",
                      100,
                      1
                    ],
                    [
                      3,
                      "C",
                      50,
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
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · one dept",
              "tables": {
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
                      "Solo",
                      10,
                      2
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
                      "HR"
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'joins',
      title: 'Joins',
      description: 'Link two tables with a shared id',
      totalCoding: 8,
      lessons: [{
        title: 'Joins',
        description: 'JOIN links two tables by a shared id. ON says how rows match. LEFT JOIN keeps all rows from the left table, even with no match.',
        explanationPoints: [
          'JOIN uses a shared id, like student_id = id.',
          'ON says how rows from the two tables match.',
          'LEFT JOIN keeps every left row. Missing values show as NULL.'
        ],
        exampleQuery: "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id\nLIMIT 5;"
      }],
      items: [
        {
          id: "inner",
          title: "INNER JOIN",
          short: "Only matching rows.",
          explanation: "INNER JOIN keeps rows that match in both tables. If there is no match, the row is removed. This is the normal JOIN behaviour.",
          whereToUse: "Use JOIN when you need data from two tables and only matched rows are valid.",
          exampleQuery: "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id\nLIMIT 5;",
          exampleNote: "Each row shows a student name with a course title."
        },
        {
          id: "left-join",
          title: "LEFT JOIN",
          short: "Keep all left rows.",
          explanation: "LEFT JOIN keeps every row from the left table. If no match exists on the right, values show as NULL. No left row is lost.",
          whereToUse: "Use LEFT JOIN to find records with no match, like students with no enrollment.",
          exampleQuery: "SELECT s.name, c.title\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nLEFT JOIN courses c ON e.course_id = c.id\nLIMIT 8;",
          exampleNote: "Students with no course still appear with an empty title."
        },
        {
          id: "multi-join",
          title: "Multiple JOINs",
          short: "Join three tables.",
          explanation: "JOIN is a table, not a column, in the query. Each JOIN adds one more table and one ON match. Two JOINs can link three tables together.",
          whereToUse: "Use multiple JOINs when the answer needs names from three tables in one result.",
          exampleQuery: "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id;",
          exampleNote: "Name comes from students. Title comes from courses."
        },
        {
          id: "alias",
          title: "Table Aliases",
          short: "Short names s, c, e.",
          explanation: "An alias is a short name for a table, like students AS s. After the alias, use s.name instead of students.name. It makes long queries readable.",
          whereToUse: "Use short aliases whenever you join tables. It prevents mistakes in long queries.",
          exampleQuery: "SELECT s.name, s.gpa\nFROM students s\nWHERE s.gpa >= 3.5;",
          exampleNote: "s means the students table in this query."
        },
        {
          id: "join-on",
          title: "JOIN ON Match",
          short: "How rows match.",
          explanation: "ON says which values must match between tables. The match is usually an id, like student_id = id. Without ON, SQL cannot link the rows.",
          whereToUse: "Always write ON with the shared id condition in every JOIN.",
          exampleQuery: "SELECT s.name, e.grade\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nLIMIT 5;",
          exampleNote: "Only enrollments rows with a matching student id are shown."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · no address table rows match",
              "tables": {
                "Person175": {
                  "cols": [
                    "PersonId",
                    "FirstName",
                    "LastName"
                  ],
                  "rows": [
                    [
                      1,
                      "Ana",
                      "Ray"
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
                      9,
                      99,
                      "Xtown",
                      "Ystate"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · all have address",
              "tables": {
                "Person175": {
                  "cols": [
                    "PersonId",
                    "FirstName",
                    "LastName"
                  ],
                  "rows": [
                    [
                      1,
                      "A",
                      "One"
                    ],
                    [
                      2,
                      "B",
                      "Two"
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
                      1,
                      "C1",
                      "S1"
                    ],
                    [
                      2,
                      2,
                      "C2",
                      "S2"
                    ]
                  ]
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · all order",
              "tables": {
                "Customers": {
                  "cols": [
                    "Id",
                    "Name"
                  ],
                  "rows": [
                    [
                      1,
                      "A"
                    ],
                    [
                      2,
                      "B"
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
                      1
                    ],
                    [
                      2,
                      2
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · none order",
              "tables": {
                "Customers": {
                  "cols": [
                    "Id",
                    "Name"
                  ],
                  "rows": [
                    [
                      1,
                      "A"
                    ],
                    [
                      2,
                      "B"
                    ]
                  ]
                },
                "Orders": {
                  "cols": [
                    "Id",
                    "CustomerId"
                  ],
                  "rows": []
                }
              }
            }
          ]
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
          "hidden": [
            {
              "label": "Hidden · extra uni rows",
              "tables": {
                "employees": {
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
                "employeeuni": {
                  "cols": [
                    "id",
                    "unique_id"
                  ],
                  "rows": [
                    [
                      2,
                      9
                    ],
                    [
                      99,
                      1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · all matched",
              "tables": {
                "employees": {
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
                "employeeuni": {
                  "cols": [
                    "id",
                    "unique_id"
                  ],
                  "rows": [
                    [
                      1,
                      5
                    ],
                    [
                      2,
                      6
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'set-operators',
      title: 'Set Operators',
      description: 'UNION, INTERSECT, EXCEPT',
      totalCoding: 4,
      lessons: [{
        title: 'Set Operators',
        description: 'Set operators join the results of two queries. UNION puts rows together and removes duplicates. INTERSECT keeps rows in both results. EXCEPT keeps rows only in the first result.',
        explanationPoints: [
          'UNION puts two result sets together and removes duplicate rows.',
          'INTERSECT keeps only rows that are in both results.',
          'EXCEPT keeps rows from the first result that are not in the second.'
        ],
        exampleQuery: "SELECT city FROM students\nUNION\nSELECT dept FROM courses;"
      }],
      items: [
        {
          id: "union",
          title: "UNION",
          short: "Combine and remove duplicates.",
          explanation: "UNION puts rows from two SELECTs together. Duplicate rows are removed from the final result. Both SELECTs must have the same number of columns.",
          whereToUse: "Use UNION when the answer needs values from two queries in one list.",
          exampleQuery: "SELECT city FROM students\nUNION\nSELECT dept FROM courses;",
          exampleNote: "Cities and departments appear together, once each."
        },
        {
          id: "intersect",
          title: "INTERSECT",
          short: "Rows in both results.",
          explanation: "INTERSECT keeps only rows that appear in both SELECT results. Rows present in only one result are removed.",
          whereToUse: "Use INTERSECT for common values, like cities present in both tables.",
          exampleQuery: "SELECT city FROM students\nINTERSECT\nSELECT city FROM students WHERE gpa >= 3.5;",
          exampleNote: "Only cities that have a high-GPA student are returned."
        },
        {
          id: "except",
          title: "EXCEPT",
          short: "Rows only in the first result.",
          explanation: "EXCEPT keeps rows from the first SELECT that are not in the second SELECT. It is like removing the second result from the first.",
          whereToUse: "Use EXCEPT to find values in one table but missing in another.",
          exampleQuery: "SELECT city FROM students\nEXCEPT\nSELECT city FROM students WHERE gpa >= 3.5;",
          exampleNote: "Cities with no high-GPA student are returned."
        },
        {
          id: "set-rules",
          title: "Set Rules",
          short: "Same columns in both sides.",
          explanation: "Both sides of a set operator must return the same number of columns. Column order must match. Data types should also match.",
          whereToUse: "Check column counts first when a set operator query gives an error.",
          exampleQuery: "SELECT name FROM students\nUNION\nSELECT title FROM courses;",
          exampleNote: "Names and course titles are combined into one list."
        },
      ],
      practiceQuestions: [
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
          "hidden": [
            {
              "label": "Hidden · same ids",
              "tables": {
                "emp1965": {
                  "cols": [
                    "employee_id",
                    "name"
                  ],
                  "rows": [
                    [
                      1,
                      "A"
                    ],
                    [
                      2,
                      "B"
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
                      1,
                      100
                    ],
                    [
                      2,
                      200
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · disjoint",
              "tables": {
                "emp1965": {
                  "cols": [
                    "employee_id",
                    "name"
                  ],
                  "rows": [
                    [
                      1,
                      "A"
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
                      200
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'subqueries',
      title: 'Subqueries',
      description: 'Query inside a query',
      totalCoding: 5,
      lessons: [{
        title: 'Subqueries',
        description: 'A subquery is a query inside another query. The inner query runs first. Its result helps the outer query filter rows.',
        explanationPoints: [
          'Put the inner query in brackets, like (SELECT ... ).',
          'A subquery can give one value, like the average gpa.',
          'The outer query then compares each row with that value.'
        ],
        exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa > (SELECT AVG(gpa) FROM students);"
      }],
      items: [
        {
          id: "scalar",
          title: "Scalar Subquery",
          short: "One value from inner query.",
          explanation: "A scalar subquery returns one value. The outer query compares each row with that one value. Example: compare GPA with the average GPA.",
          whereToUse: "Use a scalar subquery for average, maximum, or minimum based filters.",
          exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa > (SELECT AVG(gpa) FROM students);",
          exampleNote: "Only students above the average GPA are returned."
        },
        {
          id: "in-sub",
          title: "IN Subquery",
          short: "Match a list from inner query.",
          explanation: "An IN subquery returns a list of values. The outer query keeps rows whose value is in that list.",
          whereToUse: "Use IN with a SELECT when the list comes from another table or filter.",
          exampleQuery: "SELECT s.name\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nWHERE e.student_id IN (SELECT id FROM students WHERE gpa >= 3.5)\nLIMIT 5;",
          exampleNote: "Only enrollments of high-GPA students are returned."
        },
        {
          id: "from-sub",
          title: "FROM Subquery",
          short: "Inner result as a table.",
          explanation: "A FROM subquery runs first and its result acts like a temporary table. The outer query then reads from that result.",
          whereToUse: "Use a FROM subquery to group first, then filter or sort the grouped result.",
          exampleQuery: "SELECT city, n\nFROM (SELECT city, COUNT(*) AS n FROM students GROUP BY city)\nORDER BY n DESC;",
          exampleNote: "The inner query counts by city. The outer query sorts that result."
        },
        {
          id: "nested-filter",
          title: "Subquery Filter",
          short: "Filter with another query.",
          explanation: "A subquery can filter rows using a condition from a second query. This is useful when the filter value is not fixed in the question.",
          whereToUse: "Use this pattern when the question says above average, top value, or in another table set.",
          exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa >= (SELECT AVG(gpa) FROM students);\n",
          exampleNote: "Students at or above the average GPA are returned."
        },
      ],
      practiceQuestions: [
        {
          "title": "511. Game Play Analysis I (Subquery)",
          "lc": "LeetCode 511",
          "difficulty": "Easy",
          "task": "Use a subquery: find first login date for each player. Show player_id and event_date.",
          "hint": "GROUP BY player_id with MIN(event_date) does it directly. Subquery form works too.",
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
          "hidden": [
            {
              "label": "Hidden · unsorted dates",
              "tables": {
                "activity": {
                  "cols": [
                    "player_id",
                    "device_id",
                    "event_date",
                    "games_played"
                  ],
                  "rows": [
                    [
                      2,
                      1,
                      "2022-02-02",
                      1
                    ],
                    [
                      2,
                      1,
                      "2022-01-01",
                      9
                    ],
                    [
                      3,
                      1,
                      "2022-03-03",
                      1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · single row",
              "tables": {
                "activity": {
                  "cols": [
                    "player_id",
                    "device_id",
                    "event_date",
                    "games_played"
                  ],
                  "rows": [
                    [
                      9,
                      1,
                      "2020-09-09",
                      1
                    ]
                  ]
                }
              }
            }
          ]
        },
        {
          "title": "176. Second Highest Salary (Subquery)",
          "lc": "LeetCode 176",
          "difficulty": "Medium",
          "task": "Find second highest salary using a subquery. Show SecondHighestSalary, NULL if none.",
          "hint": "Inner: (SELECT MAX(salary) FROM Employee). Outer: MAX(salary) WHERE salary < inner.",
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
          "hidden": [
            {
              "label": "Hidden · negative salaries",
              "tables": {
                "Employee": {
                  "cols": [
                    "id",
                    "salary"
                  ],
                  "rows": [
                    [
                      1,
                      -5
                    ],
                    [
                      2,
                      -9
                    ],
                    [
                      3,
                      -1
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · all same",
              "tables": {
                "Employee": {
                  "cols": [
                    "id",
                    "salary"
                  ],
                  "rows": [
                    [
                      1,
                      7
                    ],
                    [
                      2,
                      7
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: 'single-row-functions',
      title: 'Single Row Functions',
      description: 'UPPER, LOWER, LENGTH, ROUND',
      totalCoding: 4,
      lessons: [{
        title: 'Single Row Functions',
        description: 'A single row function works on one row at a time and returns one value for that row. UPPER and LOWER change text case. LENGTH counts characters. ROUND rounds a number.',
        explanationPoints: [
          'UPPER(name) makes text all big letters. LOWER(name) makes it small.',
          'LENGTH(name) counts the characters in the text.',
          'ROUND(gpa, 1) rounds a number to one decimal place.'
        ],
        exampleQuery: "SELECT UPPER(name) AS name, LENGTH(name) AS len, ROUND(gpa, 1) AS gpa\nFROM students\nLIMIT 5;"
      }],
      items: [
        {
          id: "upper",
          title: "UPPER()",
          short: "Text to big letters.",
          explanation: "UPPER converts text to upper case. It works on one row at a time and returns one value for that row.",
          whereToUse: "Use UPPER to clean names or codes for display or comparison.",
          exampleQuery: "SELECT UPPER(name) AS name\nFROM students\nLIMIT 5;",
          exampleNote: "Names are shown in big letters."
        },
        {
          id: "lower",
          title: "LOWER()",
          short: "Text to small letters.",
          explanation: "LOWER converts text to lower case. Like UPPER, it works row by row.",
          whereToUse: "Use LOWER when output format needs small letters or email style text.",
          exampleQuery: "SELECT LOWER(name) AS name\nFROM students\nLIMIT 5;",
          exampleNote: "Names are shown in small letters."
        },
        {
          id: "length",
          title: "LENGTH()",
          short: "Count characters.",
          explanation: "LENGTH counts characters in text, including spaces. The result is a number for each row.",
          whereToUse: "Use LENGTH to find long names, long tweets, or text meeting a length rule.",
          exampleQuery: "SELECT name, LENGTH(name) AS len\nFROM students\nORDER BY len DESC;",
          exampleNote: "Longer names come first."
        },
        {
          id: "round",
          title: "ROUND()",
          short: "Round a decimal number.",
          explanation: "ROUND reduces decimal places. ROUND(gpa, 1) keeps one decimal. ROUND(gpa, 0) gives a whole number.",
          whereToUse: "Use ROUND for clean report values like GPA, price, or percentage.",
          exampleQuery: "SELECT name, ROUND(gpa, 1) AS gpa\nFROM students;",
          exampleNote: "GPA values are rounded to one decimal place."
        },
        {
          id: "concat",
          title: "CONCAT()",
          short: "Join text together.",
          explanation: "CONCAT joins text values into one text value. You can join columns and fixed words in one expression.",
          whereToUse: "Use CONCAT to build a full label, like name with city in one column.",
          exampleQuery: "SELECT CONCAT(name, ' - ', city) AS label\nFROM students\nLIMIT 5;",
          exampleNote: "label shows name and city in one text column."
        },
      ],
      practiceQuestions: [
        {
          "title": "1667. Fix Names in a Table",
          "lc": "LeetCode 1667",
          "difficulty": "Easy",
          "task": "Fix each name: first letter upper case, rest lower case. Show user_id and name ordered by user_id ascending.",
          "hint": "CONCAT(UPPER(SUBSTR(name,1,1)), LOWER(SUBSTR(name,2))) fixes one name. ORDER BY user_id ASC.",
          "check": "SELECT user_id, CONCAT(UPPER(SUBSTR(name, 1, 1)), LOWER(SUBSTR(name, 2))) AS name FROM users_fix ORDER BY user_id ASC;",
          "tables": [
            "users_fix"
          ],
          "visible": {
            "users_fix": {
              "cols": [
                "user_id",
                "name"
              ],
              "rows": [
                [
                  1,
                  "aLice"
                ],
                [
                  2,
                  "bOB"
                ]
              ]
            }
          },
          "hidden": [
            {
              "label": "Hidden · already correct",
              "tables": {
                "users_fix": {
                  "cols": [
                    "user_id",
                    "name"
                  ],
                  "rows": [
                    [
                      1,
                      "Alice"
                    ],
                    [
                      2,
                      "Bob"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · short names",
              "tables": {
                "users_fix": {
                  "cols": [
                    "user_id",
                    "name"
                  ],
                  "rows": [
                    [
                      10,
                      "zz"
                    ],
                    [
                      11,
                      "Q"
                    ]
                  ]
                }
              }
            }
          ]
        },
        {
          "title": "1527. Patients With a Condition (Function)",
          "lc": "LeetCode 1527",
          "difficulty": "Easy",
          "task": "Patients with conditions starting with DIAB1. Show patient_id, patient_name, conditions.",
          "hint": "conditions LIKE 'DIAB1%' is the pattern. Strings: use single quotes.",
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
          "hidden": [
            {
              "label": "Hidden · contains not starts",
              "tables": {
                "patients": {
                  "cols": [
                    "patient_id",
                    "patient_name",
                    "conditions"
                  ],
                  "rows": [
                    [
                      1,
                      "A",
                      "XDIAB1"
                    ],
                    [
                      2,
                      "B",
                      "DIAB1ZZ"
                    ]
                  ]
                }
              }
            },
            {
              "label": "Hidden · case",
              "tables": {
                "patients": {
                  "cols": [
                    "patient_id",
                    "patient_name",
                    "conditions"
                  ],
                  "rows": [
                    [
                      1,
                      "A",
                      "diab100"
                    ],
                    [
                      2,
                      "B",
                      "DIAB100"
                    ]
                  ]
                }
              }
            }
          ]
        }
      ]
    }
  ];
  global.SQLTopics = { topics: topics };
})(window);

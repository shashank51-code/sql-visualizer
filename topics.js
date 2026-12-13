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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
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
      practiceQuestions: []
    },
    {
      id: 'grand-test',
      title: 'SQL Grand Test',
      description: 'Final test - all topics mixed',
      totalCoding: 40,
      lessons: [{
        title: 'SQL Grand Test',
        description: 'The grand test mixes all topics. Read the task slowly. Pick the tables, join them if needed, filter rows, group them, then sort the result.',
        explanationPoints: [
          'First find the tables and columns the task needs.',
          'Then filter with WHERE, group with GROUP BY, and sort with ORDER BY.',
          'Check column names with AS before you run the query.'
        ],
        exampleQuery: "SELECT c.title, COUNT(*) AS n\nFROM enrollments e\nJOIN courses c ON e.course_id = c.id\nGROUP BY c.title\nORDER BY n DESC;"
      }],
      items: [
        {
          id: "gt-step1",
          title: "Step 1: Find Tables",
          short: "Pick tables and columns first.",
          explanation: "Start by reading the task and listing needed columns. Then choose the tables that hold those columns. Do this before you write SQL.",
          whereToUse: "Use this step for every mixed question. Wrong tables cause wrong joins later.",
          exampleQuery: "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id\nLIMIT 5;",
          exampleNote: "This mixed query needs students, courses, and enrollments."
        },
        {
          id: "gt-step2",
          title: "Step 2: Join and Filter",
          short: "Link tables, then filter rows.",
          explanation: "After tables, write JOINs with ON id matches. Then add WHERE tests for row filters. Row filters come before grouping.",
          whereToUse: "Use JOIN plus WHERE when the task has a condition on row values.",
          exampleQuery: "SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON e.student_id = s.id\nJOIN courses c ON e.course_id = c.id\nWHERE s.gpa >= 3.5\nLIMIT 5;",
          exampleNote: "Only high-GPA student enrollments are returned."
        },
        {
          id: "gt-step3",
          title: "Step 3: Group and Summarize",
          short: "Count or average per group.",
          explanation: "GROUP BY makes groups after joins and filters. COUNT, SUM, or AVG then summarize each group. HAVING can filter group totals.",
          whereToUse: "Use this step for per-city, per-course, or per-department total questions.",
          exampleQuery: "SELECT c.title, COUNT(*) AS n\nFROM enrollments e\nJOIN courses c ON e.course_id = c.id\nGROUP BY c.title;",
          exampleNote: "Each course title row shows its enrollment count."
        },
        {
          id: "gt-step4",
          title: "Step 4: Sort and Limit",
          short: "Final order and top rows.",
          explanation: "ORDER BY gives the final row order. LIMIT keeps only the first rows. Always check column names with AS in the final SELECT.",
          whereToUse: "Use this last step for top, latest, or ranked answer formats.",
          exampleQuery: "SELECT c.title, COUNT(*) AS n\nFROM enrollments e\nJOIN courses c ON e.course_id = c.id\nGROUP BY c.title\nORDER BY n DESC;",
          exampleNote: "Courses are sorted by enrollment count, high to low."
        },
      ],
      practiceQuestions: []
    }
  ];
  global.SQLTopics = { topics: topics };
})(window);

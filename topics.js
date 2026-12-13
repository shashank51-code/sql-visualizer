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
      practiceQuestions: []
    }
  ];
  global.SQLTopics = { topics: topics };
})(window);

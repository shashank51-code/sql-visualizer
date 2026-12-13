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
        description: 'Operators test values. = checks equal. > and < check more or less. AND needs all tests true. OR needs one test true.',
        explanationPoints: [
          'Use = , > , < , >= and <= to compare values.',
          'AND keeps a row only if all tests pass. OR keeps a row if one test passes.',
          'Text values use single quotes, like city = \'Bristol\'.'
        ],
        exampleQuery: "SELECT name, gpa\nFROM students\nWHERE gpa >= 3.5 AND city != 'Leeds'\nORDER BY gpa DESC;"
      }],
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

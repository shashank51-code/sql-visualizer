/* SQL Visualizer - a small SQL engine for teaching.
 * Reads SELECT queries only and records the rows after every step. */
(function (global) {
  'use strict';

  /* ---------------- sample data ---------------- */

  var TABLES = {
    students: {
      name: 'students',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' },
        { name: 'city', type: 'TEXT' },
        { name: 'year', type: 'INTEGER' },
        { name: 'gpa', type: 'REAL' }
      ],
      rows: [
        [1, 'Ada', 'Bristol', 1, 3.9],
        [2, 'Ben', 'Leeds', 2, 3.2],
        [3, 'Cara', 'Bristol', 3, 2.8],
        [4, 'Dan', 'York', 1, 3.6],
        [5, 'Eva', 'Leeds', 2, 3.75],
        [6, 'Finn', 'Bristol', 4, 3.1],
        [7, 'Gita', 'York', 3, 3.55],
        [8, 'Hugo', 'Leeds', 1, 2.4]
      ]
    },
    courses: {
      name: 'courses',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'title', type: 'TEXT' },
        { name: 'dept', type: 'TEXT' },
        { name: 'credits', type: 'INTEGER' }
      ],
      rows: [
        [1, 'Databases', 'CS', 4],
        [2, 'Web Design', 'Design', 3],
        [3, 'Networks', 'CS', 4],
        [4, 'Statistics', 'Maths', 3],
        [5, 'Ethics', 'Humanities', 2]
      ]
    },
    enrollments: {
      name: 'enrollments',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'student_id', type: 'INTEGER' },
        { name: 'course_id', type: 'INTEGER' },
        { name: 'grade', type: 'INTEGER' },
        { name: 'term', type: 'TEXT' }
      ],
      rows: [
        [1, 1, 1, 88, '2025-A'],
        [2, 1, 3, 74, '2025-A'],
        [3, 1, 4, 55, '2025-B'],
        [4, 2, 1, 62, '2025-A'],
        [5, 2, 2, 55, '2025-B'],
        [6, 4, 2, 91, '2025-A'],
        [7, 4, 3, 83, '2025-A'],
        [8, 5, 1, 67, '2025-B'],
        [9, 5, 2, 78, '2025-B'],
        [10, 5, 4, 81, '2025-A'],
        [11, 6, 3, 48, '2025-A'],
        [12, 6, 5, 66, '2025-B'],
        [13, 7, 1, 95, '2025-B'],
        [14, 7, 4, 88, '2025-B'],
        [15, 7, 2, 45, '2025-A'],
        [16, 7, 3, 71, '2025-B']
      ]
    },
    products: {
      name: 'products',
      columns: [
        { name: 'product_id', type: 'INTEGER' },
        { name: 'low_fats', type: 'TEXT' },
        { name: 'recyclable', type: 'TEXT' }
      ],
      rows: [
        [0, 'Y', 'Y'],
        [1, 'Y', 'N'],
        [2, 'N', 'Y'],
        [3, 'Y', 'Y'],
        [4, 'N', 'N']
      ]
    },
    world: {
      name: 'world',
      columns: [
        { name: 'name', type: 'TEXT' },
        { name: 'continent', type: 'TEXT' },
        { name: 'area', type: 'INTEGER' },
        { name: 'population', type: 'INTEGER' },
        { name: 'gdp', type: 'INTEGER' }
      ],
      rows: [
        ['Afghanistan', 'Asia', 652230, 25500100, 203430000000],
        ['Albania', 'Europe', 28748, 2837743, 12960000000],
        ['Algeria', 'Africa', 2381741, 37100000, 188681000000],
        ['Andorra', 'Europe', 468, 77265, 32141200000],
        ['Angola', 'Africa', 1246700, 20609294, 124523000000],
        ['Argentina', 'South America', 2780400, 43131987, 459200000000]
      ]
    },
    customer: {
      name: 'customer',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' },
        { name: 'referee_id', type: 'INTEGER' }
      ],
      rows: [
        [1, 'Will', null],
        [2, 'Jane', null],
        [3, 'Alex', 2],
        [4, 'Bill', null],
        [5, 'Zack', 1],
        [6, 'Mark', 2]
      ]
    },
    users: {
      name: 'users',
      columns: [
        { name: 'user_id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' }
      ],
      rows: [
        [1, 'aLice'],
        [2, 'bOB']
      ]
    },
    person: {
      name: 'person',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'email', type: 'TEXT' }
      ],
      rows: [
        [1, 'john@example.com'],
        [2, 'bob@example.com'],
        [3, 'john@example.com'],
        [4, 'sam@example.com'],
        [5, 'amy@example.com'],
        [6, 'joe@example.com'],
        [7, 'john@example.com']
      ]
    },
    weather: {
      name: 'weather',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'recordDate', type: 'TEXT' },
        { name: 'temperature', type: 'INTEGER' }
      ],
      rows: [
        [1, '2015-01-01', 10],
        [2, '2015-01-02', 25],
        [3, '2015-01-03', 20],
        [4, '2015-01-04', 30]
      ]
    },
    cinema: {
      name: 'cinema',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'movie', type: 'TEXT' },
        { name: 'description', type: 'TEXT' },
        { name: 'rating', type: 'REAL' }
      ],
      rows: [
        [1, 'War', 'great 3D', 8.9],
        [2, 'Science', 'fiction', 8.5],
        [3, 'Ice song', 'Fantacy', 8.6],
        [4, 'House card', 'Interesting', 9.1],
        [5, 'gold desert', 'boring', 9.9],
        [6, 'Lost world again', 'boring', 7.3],
        [7, 'Inception again', 'amazing', 9.0]
      ]
    },
    views: {
      name: 'views',
      columns: [
        { name: 'article_id', type: 'INTEGER' },
        { name: 'author_id', type: 'INTEGER' },
        { name: 'viewer_id', type: 'INTEGER' },
        { name: 'view_date', type: 'TEXT' }
      ],
      rows: [
        [1, 3, 5, '2019-08-01'],
        [1, 3, 6, '2019-08-02'],
        [2, 7, 7, '2019-08-01'],
        [2, 7, 6, '2019-08-02'],
        [4, 7, 1, '2019-07-22'],
        [3, 4, 4, '2019-07-21'],
        [3, 4, 4, '2019-07-21']
      ]
    },
    tweets: {
      name: 'tweets',
      columns: [
        { name: 'tweet_id', type: 'INTEGER' },
        { name: 'content', type: 'TEXT' }
      ],
      rows: [
        [1, 'Vote for my photo contest'],
        [2, 'Scratch card is open.'],
        [3, 'My goal is to make short videos and stories every day.']
      ]
    },
    sales: {
      name: 'sales',
      columns: [
        { name: 'sale_id', type: 'INTEGER' },
        { name: 'product_id', type: 'INTEGER' },
        { name: 'year', type: 'INTEGER' },
        { name: 'quantity', type: 'INTEGER' },
        { name: 'price', type: 'INTEGER' }
      ],
      rows: [
        [1, 100, 2008, 10, 5000],
        [2, 100, 2009, 12, 5000],
        [7, 200, 2011, 15, 9000]
      ]
    },
    product: {
      name: 'product',
      columns: [
        { name: 'product_id', type: 'INTEGER' },
        { name: 'product_name', type: 'TEXT' }
      ],
      rows: [
        [100, 'Nokia'],
        [200, 'Apple'],
        [300, 'Samsung']
      ]
    },
    employees: {
      name: 'employees',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'name', type: 'TEXT' }
      ],
      rows: [
        [1, 'Alice'],
        [7, 'Bob'],
        [11, 'Meir'],
        [90, 'Winston'],
        [3, 'Jonathan']
      ]
    },
    employeeuni: {
      name: 'employeeuni',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'unique_id', type: 'INTEGER' }
      ],
      rows: [
        [3, 1],
        [11, 2],
        [90, 3]
      ]
    },
    visits: {
      name: 'visits',
      columns: [
        { name: 'visit_id', type: 'INTEGER' },
        { name: 'customer_id', type: 'INTEGER' }
      ],
      rows: [
        [1, 23],
        [2, 9],
        [4, 30],
        [5, 54],
        [6, 96],
        [7, 54],
        [8, 54],
        [9, 10],
        [10, 54]
      ]
    },
    transactions: {
      name: 'transactions',
      columns: [
        { name: 'transaction_id', type: 'INTEGER' },
        { name: 'visit_id', type: 'INTEGER' },
        { name: 'amount', type: 'INTEGER' }
      ],
      rows: [
        [2, 5, 310],
        [3, 5, 300],
        [9, 5, 200],
        [12, 1, 910],
        [13, 2, 970]
      ]
    },
    person_dup: {
      name: 'person_dup',
      columns: [
        { name: 'id', type: 'INTEGER' },
        { name: 'email', type: 'TEXT' }
      ],
      rows: [
        [1, 'john@example.com'],
        [2, 'bob@example.com'],
        [3, 'john@example.com'],
        [4, 'sam@example.com'],
        [5, 'sam@example.com']
      ]
    }
  };

  var AGGREGATES = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'];
  var FUNCTIONS = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'UPPER', 'LOWER', 'LENGTH', 'SUBSTR', 'SUBSTRING', 'LEFT', 'RIGHT', 'COALESCE', 'NULLIF', 'IFNULL', 'REPLACE', 'INSTR', 'ABS', 'TRIM', 'CONCAT', 'TYPEOF'];
  var RESERVED = ['SELECT', 'DISTINCT', 'FROM', 'WHERE', 'GROUP', 'BY', 'HAVING', 'ORDER',
    'LIMIT', 'OFFSET', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS', 'ON',
    'USING', 'AND', 'OR', 'NOT', 'AS', 'ASC', 'DESC', 'IN', 'IS', 'NULL', 'LIKE', 'BETWEEN',
    'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'UNION'];

  function isAggregate(name) { return AGGREGATES.indexOf(name) !== -1; }
  function isReserved(word) { return RESERVED.indexOf(String(word).toUpperCase()) !== -1; }

  /* ---------------- errors ---------------- */

  function SQLError(message) {
    this.name = 'SQLError';
    this.message = message;
  }
  SQLError.prototype = Object.create(Error.prototype);
  SQLError.prototype.constructor = SQLError;

  function subqueryError() {
    return new SQLError('This version does not support subqueries yet. Write one query without a query inside it.');
  }

  /* ---------------- tokenizer ---------------- */

  function tokenize(sql) {
    var tokens = [];
    var i = 0;
    var len = sql.length;

    while (i < len) {
      var ch = sql[i];

      if (/\s/.test(ch)) { i++; continue; }

      if (ch === '-' && sql[i + 1] === '-') {
        while (i < len && sql[i] !== '\n') { i++; }
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        var start = i;
        while (i < len && /[A-Za-z0-9_]/.test(sql[i])) { i++; }
        var word = sql.slice(start, i);
        tokens.push({ type: 'ident', value: word, upper: word.toUpperCase() });
        continue;
      }

      if (/[0-9]/.test(ch)) {
        var nStart = i;
        while (i < len && /[0-9]/.test(sql[i])) { i++; }
        if (sql[i] === '.' && /[0-9]/.test(sql[i + 1] || '')) {
          i++;
          while (i < len && /[0-9]/.test(sql[i])) { i++; }
        }
        tokens.push({ type: 'number', value: Number(sql.slice(nStart, i)) });
        continue;
      }

      if (ch === "'") {
        i++;
        var text = '';
        var closed = false;
        while (i < len) {
          if (sql[i] === "'" && sql[i + 1] === "'") { text += "'"; i += 2; continue; }
          if (sql[i] === "'") { i++; closed = true; break; }
          text += sql[i];
          i++;
        }
        if (!closed) {
          throw new SQLError('A text value has no closing quote. Put text in single quotes, like \'Leeds\'.');
        }
        tokens.push({ type: 'string', value: text });
        continue;
      }

      var two = sql.slice(i, i + 2);
      if (two === '<=' || two === '>=' || two === '<>' || two === '!=') {
        tokens.push({ type: 'op', value: two === '!=' ? '<>' : two });
        i += 2;
        continue;
      }

      if ('=<>'.indexOf(ch) !== -1) {
        tokens.push({ type: 'op', value: ch });
        i++;
        continue;
      }

      if ('(),.*+-/%'.indexOf(ch) !== -1) {
        tokens.push({ type: 'punct', value: ch });
        i++;
        continue;
      }

      if (ch === ';') {
        tokens.push({ type: 'punct', value: ';' });
        i++;
        continue;
      }

      throw new SQLError('The character "' + ch + '" is not part of SQL here. Check the query and try again.');
    }

    tokens.push({ type: 'eof', value: '' });
    return tokens;
  }

  /* ---------------- parser ---------------- */

  function Parser(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  Parser.prototype.peek = function (n) {
    var idx = this.pos + (n || 0);
    if (idx >= this.tokens.length) { return this.tokens[this.tokens.length - 1]; }
    return this.tokens[idx];
  };

  Parser.prototype.next = function () {
    var tok = this.peek();
    if (tok.type !== 'eof') { this.pos++; }
    return tok;
  };

  Parser.prototype.atEnd = function () { return this.peek().type === 'eof'; };

  Parser.prototype.isKeyword = function (word, offset) {
    var tok = this.peek(offset || 0);
    return tok.type === 'ident' && tok.upper === word;
  };

  Parser.prototype.matchKeyword = function (word) {
    if (this.isKeyword(word)) { this.pos++; return true; }
    return false;
  };

  Parser.prototype.expectKeyword = function (word) {
    if (!this.matchKeyword(word)) { this.fail('The query needs the word ' + word + ' here.'); }
  };

  Parser.prototype.isPunct = function (ch, offset) {
    var tok = this.peek(offset || 0);
    return (tok.type === 'punct' || tok.type === 'op') && tok.value === ch;
  };

  Parser.prototype.matchPunct = function (ch) {
    if (this.isPunct(ch)) { this.pos++; return true; }
    return false;
  };

  Parser.prototype.expectPunct = function (ch, hint) {
    if (!this.matchPunct(ch)) {
      this.fail(hint || ('The query needs "' + ch + '" here.'));
    }
  };

  Parser.prototype.expectIdent = function (hint) {
    var tok = this.peek();
    if (tok.type !== 'ident') { this.fail(hint || 'A name is missing here.'); }
    this.pos++;
    return tok.value;
  };

  Parser.prototype.fail = function (message) {
    var tok = this.peek();
    var near = tok.type === 'eof' ? 'the end of the query' : '"' + (tok.value === '' ? tok.type : tok.value) + '"';
    var text = message ? message + ' ' : '';
    throw new SQLError(text + 'This query has a syntax error near ' + near + '. Check the words, commas and brackets.');
  };

  Parser.prototype.parseStatement = function () {
    if (this.atEnd()) {
      throw new SQLError('Write a query first. For example: SELECT * FROM students;');
    }
    if (!this.isKeyword('SELECT')) {
      throw new SQLError('Start the query with SELECT. This page reads SELECT queries only.');
    }
    var query = this.parseSelect();
    this.matchPunct(';');
    if (!this.atEnd()) {
      if (this.isKeyword('UNION')) {
        throw new SQLError('This version does not support UNION yet. Write one query only.');
      }
      this.fail();
    }
    return query;
  };

  Parser.prototype.parseSelect = function () {
    this.expectKeyword('SELECT');

    var query = {
      distinct: false,
      items: [],
      from: null,
      where: null,
      groupBy: null,
      having: null,
      orderBy: [],
      limit: null,
      rollup: false,
      cube: false,
      groupingSets: null
    };

    query.distinct = this.matchKeyword('DISTINCT');
    query.items.push(this.parseSelectItem());
    while (this.matchPunct(',')) {
      query.items.push(this.parseSelectItem());
    }

    this.expectKeyword('FROM');
    query.from = this.parseTableRef();

    for (;;) {
      var joinType = null;
      if (this.matchKeyword('INNER')) {
        this.expectKeyword('JOIN');
        joinType = 'inner';
      } else if (this.matchKeyword('LEFT')) {
        this.matchKeyword('OUTER');
        this.expectKeyword('JOIN');
        joinType = 'left';
      } else if (this.matchKeyword('RIGHT')) {
        this.matchKeyword('OUTER');
        this.expectKeyword('JOIN');
        joinType = 'right';
      } else if (this.matchKeyword('FULL')) {
        this.matchKeyword('OUTER');
        this.expectKeyword('JOIN');
        joinType = 'full';
      } else if (this.matchKeyword('CROSS')) {
        this.expectKeyword('JOIN');
        joinType = 'cross';
      } else if (this.matchKeyword('JOIN')) {
        joinType = 'inner';
      } else {
        break;
      }

      var ref = this.parseTableRef();
      var on = null;
      if (joinType !== 'cross') {
        if (!this.isKeyword('ON')) {
          throw new SQLError('A join needs a link between the tables. Add ON and the two columns, like ON students.id = enrollments.student_id.');
        }
        this.expectKeyword('ON');
        on = this.parseExpr();
      }
      query.from.joins.push({ type: joinType, ref: ref, on: on });
    }

    if (this.matchKeyword('WHERE')) { query.where = this.parseExpr(); }

    if (this.matchKeyword('GROUP')) {
      this.expectKeyword('BY');
      if (this.isKeyword('ROLLUP')) {
        this.next();
        this.expectPunct('(');
        query.groupBy = this.parseExprList();
        this.expectPunct(')');
        query.rollup = true;
      } else if (this.isKeyword('CUBE')) {
        this.next();
        this.expectPunct('(');
        query.groupBy = this.parseExprList();
        this.expectPunct(')');
        query.cube = true;
      } else if (this.peek().type === 'ident' && String(this.peek().value).toUpperCase() === 'GROUPING') {
        // GROUP BY GROUPING SETS (...)
        this.next();
        var setsTok = this.next();
        if (!(setsTok.type === 'ident' && String(setsTok.value).toUpperCase() === 'SETS')) {
          throw new SQLError('After GROUPING, write SETS, like GROUP BY GROUPING SETS ((city), ()).');
        }
        this.expectPunct('(');
        query.groupingSets = [];
        query.groupBy = [];
        var seen = {};
        var parseOneSet = function () {
          if (this.isPunct('(')) {
            this.next();
            if (this.isPunct(')')) { this.next(); return []; }
            var list = this.parseExprList();
            this.expectPunct(')');
            return list;
          }
          return [this.parseExpr()];
        }.bind(this);
        do {
          var set = parseOneSet();
          query.groupingSets.push(set);
          set.forEach(function (expr) {
            var k = exprText(expr).toLowerCase();
            if (!seen[k]) { seen[k] = true; query.groupBy.push(expr); }
          });
        } while (this.matchPunct(','));
        this.expectPunct(')');
      } else {
        query.groupBy = this.parseExprList();
      }
    }

    if (this.matchKeyword('HAVING')) { query.having = this.parseExpr(); }

    if (this.matchKeyword('ORDER')) {
      this.expectKeyword('BY');
      query.orderBy = this.parseOrderList();
    }

    if (this.matchKeyword('LIMIT')) {
      var tok = this.next();
      if (tok.type !== 'number' || !isFinite(tok.value) || tok.value < 0 || Math.floor(tok.value) !== tok.value) {
        throw new SQLError('LIMIT needs a whole number of rows, like LIMIT 3. Write the number right after LIMIT.');
      }
      query.limit = tok.value;
    }

    return query;
  };

  Parser.prototype.parseSelectItem = function () {
    if (this.isPunct('*')) {
      this.next();
      return { kind: 'star' };
    }

    if (this.peek().type === 'ident' && this.isPunct('.', 1) && this.isPunct('*', 2)) {
      var tableName = this.next().value;
      this.next();
      this.next();
      return { kind: 'tableStar', table: tableName };
    }

    var expr = this.parseExpr();
    var alias = null;

    if (this.matchKeyword('AS')) {
      alias = this.expectIdent('After AS, write the name for the column.');
    } else if (this.peek().type === 'ident' && !isReserved(this.peek().value)) {
      alias = this.next().value;
    }

    return { kind: 'expr', expr: expr, alias: alias };
  };

  Parser.prototype.parseTableRef = function () {
    var ref = { table: null, alias: null, joins: [], subquery: null };

    if (this.isPunct('(')) {
      this.next();
      if (!this.isKeyword('SELECT') && !this.isKeyword('WITH')) {
        throw new SQLError('A bracket in FROM must start with SELECT or WITH.');
      }
      var depth = 1;
      var parts = [];
      while (!this.atEnd() && depth > 0) {
        var tok = this.peek();
        if (tok.type === 'punct' && tok.value === '(') { depth++; }
        if (tok.type === 'punct' && tok.value === ')') {
          if (depth === 1) { this.next(); break; }
          depth--;
        }
        parts.push(this.tokenText(tok));
        this.next();
      }
      ref.subquery = parts.join(' ').trim();
      if (!ref.subquery) { throw new SQLError('The subquery in FROM is empty.'); }
      if (this.matchKeyword('AS')) {
        ref.alias = this.expectIdent('After AS, write a short name for the subquery result.');
      } else if (this.peek().type === 'ident' && !isReserved(this.peek().value)) {
        ref.alias = this.next().value;
      } else {
        ref.alias = 'subquery';
      }
      return ref;
    }

    var nameTok = this.peek();
    if (nameTok.type !== 'ident' || isReserved(nameTok.value)) {
      throw new SQLError('After FROM, write a table name, such as students. Open the Tables panel to see the names.');
    }
    this.pos++;

    ref.table = nameTok.value;
    if (this.matchKeyword('AS')) {
      ref.alias = this.expectIdent('After AS, write a short name for the table.');
    } else if (this.peek().type === 'ident' && !isReserved(this.peek().value)) {
      ref.alias = this.next().value;
    }
    return ref;
  };

  Parser.prototype.parseExprList = function () {
    var list = [this.parseExpr()];
    while (this.matchPunct(',')) { list.push(this.parseExpr()); }
    return list;
  };

  Parser.prototype.parseOrderList = function () {
    var list = [];
    do {
      var item = { expr: this.parseExpr(), dir: 'asc' };
      if (this.matchKeyword('DESC')) { item.dir = 'desc'; }
      else { this.matchKeyword('ASC'); }
      list.push(item);
    } while (this.matchPunct(','));
    return list;
  };

  Parser.prototype.parseExpr = function () { return this.parseOr(); };

  Parser.prototype.parseOr = function () {
    var left = this.parseAnd();
    while (this.matchKeyword('OR')) {
      left = { type: 'binary', op: 'OR', left: left, right: this.parseAnd() };
    }
    return left;
  };

  Parser.prototype.parseAnd = function () {
    var left = this.parseNot();
    while (this.matchKeyword('AND')) {
      left = { type: 'binary', op: 'AND', left: left, right: this.parseNot() };
    }
    return left;
  };

  Parser.prototype.parseNot = function () {
    if (this.matchKeyword('NOT')) {
      if (this.isKeyword('EXISTS')) {
        this.next();
        var notExistsSql = this.parseRawSubquery();
        return { type: 'exists', subquery: notExistsSql, neg: true };
      }
      return { type: 'not', expr: this.parseNot() };
    }
    return this.parseComparison();
  };

  Parser.prototype.parseComparison = function () {
    var left = this.parseAdditive();

    for (;;) {
      if (this.matchKeyword('IS')) {
        var neg = this.matchKeyword('NOT');
        this.expectKeyword('NULL');
        left = { type: 'isnull', expr: left, neg: neg };
        continue;
      }

      if (this.isKeyword('NOT')) {
        this.next();
        if (this.matchKeyword('LIKE')) {
          left = { type: 'like', expr: left, pattern: this.parseAdditive(), neg: true };
          continue;
        }
        if (this.matchKeyword('IN')) {
          if (this.isPunct('(') && this.peek(1) && this.peek(1).type === 'ident' && this.peek(1).upper === 'SELECT') {
            var inSubSqlNeg = this.parseRawSubquery();
            left = { type: 'inSubquery', expr: left, subquery: inSubSqlNeg, neg: true };
            continue;
          }
          left = { type: 'in', expr: left, list: this.parseInList(), neg: true };
          continue;
        }
        if (this.matchKeyword('BETWEEN')) {
          var lowNeg = this.parseAdditive();
          this.expectKeyword('AND');
          var highNeg = this.parseAdditive();
          left = { type: 'between', expr: left, low: lowNeg, high: highNeg, neg: true };
          continue;
        }
        this.fail('After NOT, write LIKE, IN or BETWEEN.');
      }

      if (this.matchKeyword('LIKE')) {
        left = { type: 'like', expr: left, pattern: this.parseAdditive(), neg: false };
        continue;
      }

      if (this.matchKeyword('IN')) {
        if (this.isPunct('(') && this.peek(1) && this.peek(1).type === 'ident' && this.peek(1).upper === 'SELECT') {
          var inSubSql = this.parseRawSubquery();
          left = { type: 'inSubquery', expr: left, subquery: inSubSql, neg: false };
          continue;
        }
        left = { type: 'in', expr: left, list: this.parseInList(), neg: false };
        continue;
      }

      if (this.matchKeyword('BETWEEN')) {
        var low = this.parseAdditive();
        this.expectKeyword('AND');
        var high = this.parseAdditive();
        left = { type: 'between', expr: left, low: low, high: high, neg: false };
        continue;
      }

      var tok = this.peek();
      if (tok.type === 'op') {
        this.next();
        left = { type: 'binary', op: tok.value, left: left, right: this.parseAdditive() };
        continue;
      }

      break;
    }

    return left;
  };

  Parser.prototype.parseInList = function () {
    this.expectPunct('(', 'After IN, write the values in brackets, like IN (1, 2, 3).');
    if (this.isKeyword('SELECT')) { throw subqueryError(); }
    var list = [];
    if (!this.isPunct(')')) {
      list.push(this.parseExpr());
      while (this.matchPunct(',')) { list.push(this.parseExpr()); }
    }
    this.expectPunct(')', 'The list after IN needs a closing bracket.');
    return list;
  };

  Parser.prototype.parseAdditive = function () {
    var left = this.parseMultiplicative();
    for (;;) {
      if (this.isPunct('+') || this.isPunct('-')) {
        var op = this.next().value;
        left = { type: 'binary', op: op, left: left, right: this.parseMultiplicative() };
      } else {
        break;
      }
    }
    return left;
  };

  Parser.prototype.parseMultiplicative = function () {
    var left = this.parseUnary();
    for (;;) {
      if (this.isPunct('*') || this.isPunct('/') || this.isPunct('%')) {
        var op = this.next().value;
        left = { type: 'binary', op: op, left: left, right: this.parseUnary() };
      } else {
        break;
      }
    }
    return left;
  };

  Parser.prototype.parseUnary = function () {
    if (this.isPunct('-')) { this.next(); return { type: 'neg', expr: this.parseUnary() }; }
    if (this.isPunct('+')) { this.next(); return this.parseUnary(); }
    return this.parsePrimary();
  };

  Parser.prototype.tokenText = function (tok) {
    if (!tok) { return ''; }
    if (tok.type === 'string') { return "'" + tok.value + "'"; }
    if (tok.type === 'number') { return String(tok.value); }
    return String(tok.value);
  };

  Parser.prototype.parseRawSubquery = function () {
    if (!this.isPunct('(')) { this.fail('A subquery needs brackets, like (SELECT ...).'); }
    this.next();
    if (!this.isKeyword('SELECT')) {
      this.fail('A subquery must start with SELECT.');
    }
    var depth = 1;
    var parts = [];
    while (!this.atEnd() && depth > 0) {
      var tok = this.peek();
      if (tok.type === 'punct' && tok.value === '(') { depth++; }
      if (tok.type === 'punct' && tok.value === ')') {
        if (depth === 1) { this.next(); break; }
        depth--;
      }
      parts.push(this.tokenText(tok));
      this.next();
    }
    return parts.join(' ');
  };

  Parser.prototype.parsePrimary = function () {
    var tok = this.peek();

    if (this.isKeyword('EXISTS')) {
      this.next();
      var existsSql = this.parseRawSubquery();
      return { type: 'exists', subquery: existsSql, neg: false };
    }

    if (this.isPunct('(') && this.peek(1) && this.peek(1).type === 'ident' && this.peek(1).upper === 'SELECT') {
      var subSql = this.parseRawSubquery();
      return { type: 'subquery', subquery: subSql };
    }

    if (tok.type === 'number') { this.next(); return { type: 'number', value: tok.value }; }
    if (tok.type === 'string') { this.next(); return { type: 'string', value: tok.value }; }

    if (this.isKeyword('NULL')) { this.next(); return { type: 'null' }; }
    if (this.isKeyword('CASE')) { return this.parseCase(); }

    if (this.isPunct('(')) {
      this.next();
      if (this.isKeyword('SELECT')) { throw subqueryError(); }
      var inner = this.parseExpr();
      this.expectPunct(')', 'A bracket was opened but not closed.');
      return inner;
    }

    if (tok.type === 'ident' && String(tok.value).toUpperCase() === 'CAST') {
      this.next();
      this.expectPunct('(');
      var castExpr = this.parseExpr();
      this.expectKeyword('AS');
      var typeTok = this.next();
      var castType = (typeTok.type === 'ident') ? typeTok.value : String(typeTok.value);
      this.expectPunct(')');
      return { type: 'cast', expr: castExpr, targetType: castType };
    }

    if (tok.type === 'ident') {
      var name = tok.value;

      if (this.isPunct('(', 1)) {
        var fnName = String(name).toUpperCase();
        this.next();
        this.next();
        if (FUNCTIONS.indexOf(fnName) === -1) {
          throw new SQLError('There is no function called ' + name + ' in this version. You can use COUNT, SUM, AVG, MIN, MAX, ROUND, UPPER, LOWER and LENGTH.');
        }
        var args = [];
        if (!this.isPunct(')')) {
          if (this.isPunct('*')) {
            if (fnName !== 'COUNT') {
              throw new SQLError('Only COUNT can use a star inside its brackets, like COUNT(*).');
            }
            this.next();
            args.push({ type: 'star' });
          } else {
            args.push(this.parseExpr());
            while (this.matchPunct(',')) { args.push(this.parseExpr()); }
          }
        }
        this.expectPunct(')', 'The function ' + fnName + ' needs a closing bracket.');
        return { type: 'func', name: fnName, args: args };
      }

      this.next();
      if (this.isPunct('.')) {
        this.next();
        var col = this.next();
        if (col.type !== 'ident') { this.fail('After a dot, write a column name.'); }
        return { type: 'column', table: name, name: col.value };
      }
      return { type: 'column', table: null, name: name };
    }

    if (this.isPunct('*')) {
      throw new SQLError('The star * only works in the SELECT list or in COUNT(*). Write the column names here.');
    }

    this.fail();
  };

  Parser.prototype.parseCase = function () {
    this.expectKeyword('CASE');

    var node = { type: 'case', base: null, whens: [], elseVal: null };
    if (!this.isKeyword('WHEN')) { node.base = this.parseExpr(); }

    while (this.matchKeyword('WHEN')) {
      var cond = this.parseExpr();
      this.expectKeyword('THEN');
      var val = this.parseExpr();
      node.whens.push({ cond: cond, val: val });
    }

    if (node.whens.length === 0) {
      throw new SQLError('A CASE needs at least one WHEN ... THEN ... part.');
    }

    if (this.matchKeyword('ELSE')) { node.elseVal = this.parseExpr(); }
    this.expectKeyword('END');
    return node;
  };

  function parseSQL(sql) {
    return new Parser(tokenize(sql)).parseStatement();
  }

  /* ---------------- AST helpers ---------------- */

  function exprText(node) {
    if (!node) { return ''; }
    switch (node.type) {
      case 'number': return String(node.value);
      case 'string': return "'" + node.value + "'";
      case 'null': return 'NULL';
      case 'column': return (node.table ? node.table + '.' : '') + node.name;
      case 'star': return '*';
      case 'func': return node.name + '(' + node.args.map(exprText).join(', ') + ')';
      case 'binary': return exprText(node.left) + ' ' + node.op + ' ' + exprText(node.right);
      case 'not': return 'NOT ' + exprText(node.expr);
      case 'neg': return '-' + exprText(node.expr);
      case 'isnull': return exprText(node.expr) + ' IS ' + (node.neg ? 'NOT ' : '') + 'NULL';
      case 'like': return exprText(node.expr) + (node.neg ? ' NOT LIKE ' : ' LIKE ') + exprText(node.pattern);
      case 'in': return exprText(node.expr) + (node.neg ? ' NOT IN (' : ' IN (') + node.list.map(exprText).join(', ') + ')';
      case 'between': return exprText(node.expr) + ' BETWEEN ' + exprText(node.low) + ' AND ' + exprText(node.high);
      case 'case': return 'CASE ... END';
      case 'subquery': return '(subquery)';
      case 'exists': return (node.neg ? 'NOT EXISTS' : 'EXISTS') + ' (subquery)';
      case 'inSubquery': return exprText(node.expr) + (node.neg ? ' NOT IN ' : ' IN ') + '(subquery)';
      case 'cast': return 'CAST(' + exprText(node.expr) + ' AS ' + node.targetType + ')';
      default: return '?';
    }
  }

  function hasAggregate(node) {
    if (!node) { return false; }
    switch (node.type) {
      case 'func': return isAggregate(node.name) || node.args.some(hasAggregate);
      case 'binary': return hasAggregate(node.left) || hasAggregate(node.right);
      case 'not': return hasAggregate(node.expr);
      case 'neg': return hasAggregate(node.expr);
      case 'isnull': return hasAggregate(node.expr);
      case 'like': return hasAggregate(node.expr) || hasAggregate(node.pattern);
      case 'in': return hasAggregate(node.expr) || node.list.some(hasAggregate);
      case 'between': return hasAggregate(node.expr) || hasAggregate(node.low) || hasAggregate(node.high);
      case 'case':
        return hasAggregate(node.base) ||
          node.whens.some(function (w) { return hasAggregate(w.cond) || hasAggregate(w.val); }) ||
          hasAggregate(node.elseVal);
      case 'inSubquery': return hasAggregate(node.expr);
      case 'cast': return hasAggregate(node.expr);
      default: return false;
    }
  }

  function findAggregate(node) {
    if (!node) { return null; }
    if (node.type === 'func' && isAggregate(node.name)) { return node.name; }
    if (node.type === 'func') {
      for (var i = 0; i < node.args.length; i++) {
        var hit = findAggregate(node.args[i]);
        if (hit) { return hit; }
      }
      return null;
    }
    if (node.type === 'binary') {
      return findAggregate(node.left) || findAggregate(node.right);
    }
    if (node.type === 'not' || node.type === 'neg' || node.type === 'isnull') {
      return findAggregate(node.expr);
    }
    if (node.type === 'like') { return findAggregate(node.expr) || findAggregate(node.pattern); }
    if (node.type === 'in') {
      for (var j = 0; j < node.list.length; j++) {
        var hitIn = findAggregate(node.list[j]);
        if (hitIn) { return hitIn; }
      }
      return findAggregate(node.expr);
    }
    if (node.type === 'between') {
      return findAggregate(node.expr) || findAggregate(node.low) || findAggregate(node.high);
    }
    if (node.type === 'case') {
      var base = findAggregate(node.base);
      if (base) { return base; }
      for (var k = 0; k < node.whens.length; k++) {
        var hitWhen = findAggregate(node.whens[k].cond) || findAggregate(node.whens[k].val);
        if (hitWhen) { return hitWhen; }
      }
      return findAggregate(node.elseVal);
    }
    return null;
  }

  /* ---------------- value helpers ---------------- */

  function looseEqual(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) { return false; }
    if (typeof a === 'number' && typeof b === 'number') { return Math.abs(a - b) < 1e-9; }
    if (typeof a === 'number' || typeof b === 'number') {
      var na = Number(a);
      var nb = Number(b);
      if (!isNaN(na) && !isNaN(nb)) { return Math.abs(na - nb) < 1e-9; }
    }
    return String(a).toLowerCase() === String(b).toLowerCase();
  }

  function compareValues(a, b) {
    if (typeof a === 'number' && typeof b === 'number') { return a - b; }
    if (typeof a === 'number' || typeof b === 'number') {
      var na = Number(a);
      var nb = Number(b);
      if (!isNaN(na) && !isNaN(nb)) { return na - nb; }
    }
    var sa = String(a).toLowerCase();
    var sb = String(b).toLowerCase();
    if (sa < sb) { return -1; }
    if (sa > sb) { return 1; }
    return 0;
  }

  function likeMatch(value, pattern) {
    if (value === null || value === undefined || pattern === null || pattern === undefined) { return null; }
    var re = '^';
    var text = String(pattern);
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === '%') { re += '.*'; }
      else if (ch === '_') { re += '.'; }
      else { re += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    }
    re += '$';
    return new RegExp(re, 'i').test(String(value));
  }

  function isTrue(value) { return value === true; }

  /* ---------------- expression evaluation ---------------- */

  function findColumn(ref, schema) {
    var name = String(ref.name).toLowerCase();
    var table = ref.table ? String(ref.table).toLowerCase() : null;
    var hits = [];

    for (var i = 0; i < schema.length; i++) {
      var col = schema[i];
      if (col.name.toLowerCase() !== name) { continue; }
      if (table && col.qualifier.toLowerCase() !== table && col.table.toLowerCase() !== table) { continue; }
      hits.push(col);
    }

    if (hits.length === 0) {
      if (table) {
        throw new SQLError('There is no column called ' + ref.name + ' in ' + ref.table + '. Open the Tables panel to see the column names.');
      }
      throw new SQLError('There is no column called ' + ref.name + ' in this query. Open the Tables panel to see the column names.');
    }

    if (hits.length > 1) {
      throw new SQLError('The column ' + ref.name + ' is in more than one table. Write ' +
        hits[0].qualifier + '.' + ref.name + ' or ' + hits[1].qualifier + '.' + ref.name + '.');
    }

    return hits[0];
  }

  function evalExpr(node, ctx) {
    switch (node.type) {
      case 'number':
      case 'string':
        return node.value;

      case 'null':
        return null;

      case 'star':
        throw new SQLError('The star * only works in the SELECT list or in COUNT(*).');

      case 'column':
        return ctx.values[findColumn(node, ctx.schema).index];

      case 'neg': {
        var v = evalExpr(node.expr, ctx);
        return v === null || v === undefined ? null : -Number(v);
      }

      case 'not': {
        var inner = evalExpr(node.expr, ctx);
        if (inner === null || inner === undefined) { return null; }
        return !inner;
      }

      case 'isnull': {
        var val = evalExpr(node.expr, ctx);
        var isNull = val === null || val === undefined;
        return node.neg ? !isNull : isNull;
      }

      case 'like': {
        var target = evalExpr(node.expr, ctx);
        var pattern = evalExpr(node.pattern, ctx);
        var match = likeMatch(target, pattern);
        if (match === null) { return null; }
        return node.neg ? !match : match;
      }

      case 'in': {
        var leftVal = evalExpr(node.expr, ctx);
        if (leftVal === null || leftVal === undefined) { return null; }
        var found = false;
        for (var i = 0; i < node.list.length; i++) {
          if (looseEqual(leftVal, evalExpr(node.list[i], ctx))) { found = true; break; }
        }
        return node.neg ? !found : found;
      }

      case 'between': {
        var bv = evalExpr(node.expr, ctx);
        var lowV = evalExpr(node.low, ctx);
        var highV = evalExpr(node.high, ctx);
        if (bv === null || lowV === null || highV === null) { return null; }
        var inside = compareValues(bv, lowV) >= 0 && compareValues(bv, highV) <= 0;
        return node.neg ? !inside : inside;
      }

      case 'case': {
        var baseVal = node.base ? evalExpr(node.base, ctx) : null;
        for (var w = 0; w < node.whens.length; w++) {
          var when = node.whens[w];
          var hit;
          if (node.base) {
            hit = looseEqual(baseVal, evalExpr(when.cond, ctx));
          } else {
            hit = isTrue(evalExpr(when.cond, ctx));
          }
          if (hit) { return evalExpr(when.val, ctx); }
        }
        return node.elseVal ? evalExpr(node.elseVal, ctx) : null;
      }

      case 'func':
        return evalFunc(node, ctx);

      case 'binary': {
        var op = node.op;

        if (op === 'AND' || op === 'OR') {
          var l = evalExpr(node.left, ctx);
          var r = evalExpr(node.right, ctx);
          if (op === 'AND') {
            if (l === false || r === false) { return false; }
            if (l === null || r === null || l === undefined || r === undefined) { return null; }
            return true;
          }
          if (l === true || r === true) { return true; }
          if (l === null || r === null || l === undefined || r === undefined) { return null; }
          return false;
        }

        var lv = evalExpr(node.left, ctx);
        var rv = evalExpr(node.right, ctx);

        if (op === '+' || op === '-' || op === '*' || op === '/' || op === '%') {
          if (lv === null || rv === null || lv === undefined || rv === undefined) { return null; }
          var a = Number(lv);
          var b = Number(rv);
          if (op === '+') { return a + b; }
          if (op === '-') { return a - b; }
          if (op === '*') { return a * b; }
          if (op === '/') { return b === 0 ? null : a / b; }
          return b === 0 ? null : a % b;
        }

        if (lv === null || rv === null || lv === undefined || rv === undefined) { return null; }

        switch (op) {
          case '=': return looseEqual(lv, rv);
          case '<>': return !looseEqual(lv, rv);
          case '<': return compareValues(lv, rv) < 0;
          case '>': return compareValues(lv, rv) > 0;
          case '<=': return compareValues(lv, rv) <= 0;
          case '>=': return compareValues(lv, rv) >= 0;
          default: throw new SQLError('The operator ' + op + ' is not supported. Use =, <>, <, >, <= or >=.');
        }
      }

      case 'subquery': {
        var subOut = run(node.subquery);
        if (!subOut.result.rows.length) { return null; }
        return subOut.result.rows[0][0];
      }

      case 'exists': {
        var exOut = run(node.subquery);
        var found = exOut.result.rows.length > 0;
        return node.neg ? !found : found;
      }

      case 'inSubquery': {
        var val = evalExpr(node.expr, ctx);
        if (val === null || val === undefined) { return null; }
        var inOut = run(node.subquery);
        var hit = inOut.result.rows.some(function (r) {
          return looseEqual(val, r.length ? r[0] : null);
        });
        return node.neg ? !hit : hit;
      }

      case 'cast': {
        var castValue = evalExpr(node.expr, ctx);
        if (castValue === null || castValue === undefined) { return null; }
        var targetType = String(node.targetType).toUpperCase();
        if (/INT/.test(targetType)) {
          var intNum = Number(castValue);
          return isNaN(intNum) ? null : Math.trunc(intNum);
        }
        if (/REAL|FLOAT|DOUBLE|NUM|DEC/.test(targetType)) {
          var realNum = Number(castValue);
          return isNaN(realNum) ? null : realNum;
        }
        if (/CHAR|TEXT|VARCHAR|CLOB/.test(targetType)) {
          return String(castValue);
        }
        if (/DATE|TIME/.test(targetType)) {
          return String(castValue);
        }
        return castValue;
      }

      default:
        throw new SQLError('This part of the query is not supported.');
    }
  }

  function evalFunc(node, ctx) {
    var name = node.name;

    if (isAggregate(name)) {
      if (!ctx.group) {
        throw new SQLError(name + '() counts or combines many rows. It cannot go in WHERE. Use HAVING after GROUP BY.');
      }

      var arg = node.args[0];
      if (!arg) {
        throw new SQLError(name + '() needs a value inside its brackets, like ' + name + '(*).');
      }

      if (name === 'COUNT' && arg.type === 'star') { return ctx.group.length; }

      var values = [];
      for (var i = 0; i < ctx.group.length; i++) {
        var v = evalExpr(arg, { values: ctx.group[i], schema: ctx.schema, group: null });
        if (v !== null && v !== undefined) { values.push(v); }
      }

      if (name === 'COUNT') { return values.length; }

      if (values.length === 0) { return null; }

      if (name === 'SUM' || name === 'AVG') {
        var total = 0;
        for (var s = 0; s < values.length; s++) { total += Number(values[s]); }
        return name === 'AVG' ? total / values.length : total;
      }

      if (name === 'MIN') {
        return values.reduce(function (a, b) { return compareValues(a, b) <= 0 ? a : b; });
      }

      return values.reduce(function (a, b) { return compareValues(a, b) >= 0 ? a : b; });
    }

    var args = node.args.map(function (argNode) { return evalExpr(argNode, ctx); });

    switch (name) {
      case 'ROUND': {
        if (args[0] === null || args[0] === undefined) { return null; }
        var places = args.length > 1 && args[1] !== null ? Number(args[1]) : 0;
        var factor = Math.pow(10, places);
        return Math.round(Number(args[0]) * factor) / factor;
      }
      case 'UPPER':
        return args[0] === null || args[0] === undefined ? null : String(args[0]).toUpperCase();
      case 'LOWER':
        return args[0] === null || args[0] === undefined ? null : String(args[0]).toLowerCase();
      case 'LENGTH':
        return args[0] === null || args[0] === undefined ? null : String(args[0]).length;
      case 'SUBSTR':
      case 'SUBSTRING': {
        if (args[0] === null || args[0] === undefined) { return null; }
        var text = String(args[0]);
        var start = args.length > 1 ? Number(args[1]) : 1;
        var len = args.length > 2 ? Number(args[2]) : (text.length - start + 1);
        if (isNaN(start) || isNaN(len)) { return null; }
        var from = start < 1 ? 0 : start - 1;
        return text.substr(from, len);
      }
      case 'COALESCE':
      case 'IFNULL': {
        for (var ci = 0; ci < node.args.length; ci++) {
          var cv = evalExpr(node.args[ci], ctx);
          if (cv !== null && cv !== undefined) { return cv; }
        }
        return null;
      }
      case 'NULLIF': {
        var n1 = evalExpr(node.args[0], ctx);
        var n2 = evalExpr(node.args[1], ctx);
        return looseEqual(n1, n2) ? null : n1;
      }
      case 'REPLACE': {
        if (args[0] === null || args[0] === undefined) { return null; }
        return String(args[0]).split(String(args[1] == null ? '' : args[1])).join(String(args[2] == null ? '' : args[2]));
      }
      case 'INSTR': {
        if (args[0] === null || args[0] === undefined || args[1] === null || args[1] === undefined) { return null; }
        return String(args[0]).indexOf(String(args[1])) + 1;
      }
      case 'ABS': {
        if (args[0] === null || args[0] === undefined) { return null; }
        return Math.abs(Number(args[0]));
      }
      case 'TRIM': {
        if (args[0] === null || args[0] === undefined) { return null; }
        return String(args[0]).trim();
      }
      case 'CONCAT': {
        var out = '';
        for (var k = 0; k < args.length; k++) {
          if (args[k] === null || args[k] === undefined) { return null; }
          out += String(args[k]);
        }
        return out;
      }
      case 'TYPEOF': {
        var tv = args[0];
        if (tv === null || tv === undefined) { return 'null'; }
        if (typeof tv === 'number') { return Number.isInteger(tv) ? 'integer' : 'real'; }
        return 'text';
      }
      case 'LEFT': {
        if (args[0] === null || args[0] === undefined) { return null; }
        var t = String(args[0]);
        var n = args.length > 1 ? Number(args[1]) : 0;
        if (isNaN(n)) { return null; }
        return t.substr(0, n);
      }
      case 'RIGHT': {
        if (args[0] === null || args[0] === undefined) { return null; }
        var txt = String(args[0]);
        var m = args.length > 1 ? Number(args[1]) : 0;
        if (isNaN(m)) { return null; }
        return m >= txt.length ? txt : txt.substr(txt.length - m);
      }
      default:
        throw new SQLError('There is no function called ' + name + ' in this version.');
    }
  }

  /* ---------------- table loading ---------------- */

  function getTable(name) {
    var key = String(name).toLowerCase();
    if (!TABLES[key]) {
      throw new SQLError('There is no table called ' + name + '. Open the Tables panel to see the names.');
    }
    return TABLES[key];
  }

  /* ---------------- query run ---------------- */

  function plural(n) { return n === 1 ? '' : 's'; }

  function nullRow(length) {
    var row = [];
    for (var i = 0; i < length; i++) { row.push(null); }
    return row;
  }

  function rowKey(values) {
    return JSON.stringify(values.map(function (value) {
      return typeof value === 'number' ? Math.round(value * 1e6) / 1e6 : value;
    }));
  }

  function groupRows(groups) {
    return groups.map(function (group) {
      return group.key.concat([group.rows.length]);
    });
  }

  function makeStep(key, title, explain, columns, rows, countLabel) {
    return {
      key: key,
      title: title,
      explain: explain,
      columns: columns.slice(),
      rows: rows.map(function (row) { return row.slice(); }),
      count: rows.length,
      countLabel: countLabel
    };
  }

  function resolveRef(ref) {
    if (ref.subquery) {
      var out = run(ref.subquery);
      var qName = ref.alias || 'subquery';
      var cols = ((out.result && out.result.columns) || []).map(function (c) { return { name: c, type: 'TEXT' }; });
      var srcRows = ((out.result && out.result.rows) || []).map(function (r) { return r.slice(); });
      return { name: qName, columns: cols, rows: srcRows };
    }
    return getTable(ref.table);
  }

  function buildSource(query) {
    var base = resolveRef(query.from);
    var qualifier = query.from.alias || base.name;
    var schema = base.columns.map(function (col, index) {
      return { qualifier: qualifier, table: base.name, name: col.name, type: col.type, index: index };
    });
    var rows = base.rows.map(function (row) { return row.slice(); });
    var tables = [base.name];

    query.from.joins.forEach(function (join) {
      var table = resolveRef(join.ref);
      var rightQualifier = join.ref.alias || table.name;

      schema.forEach(function (col) {
        if (col.qualifier.toLowerCase() === rightQualifier.toLowerCase()) {
          throw new SQLError('The name ' + rightQualifier + ' is used twice. Give one table a different short name, like FROM students s.');
        }
      });

      var rightSchema = table.columns.map(function (col, index) {
        return {
          qualifier: rightQualifier,
          table: table.name,
          name: col.name,
          type: col.type,
          index: schema.length + index
        };
      });
      var combinedSchema = schema.concat(rightSchema);
      var out = [];
      var leftWidth = schema.length;

      if (join.type === 'cross') {
        rows.forEach(function (leftRow) {
          table.rows.forEach(function (rightRow) {
            out.push(leftRow.concat(rightRow.slice()));
          });
        });
      } else {
        var matchedRight = {};
        rows.forEach(function (leftRow) {
          var matched = false;
          table.rows.forEach(function (rightRow, ri) {
            var combined = leftRow.concat(rightRow.slice());
            var ok = isTrue(evalExpr(join.on, { values: combined, schema: combinedSchema, group: null }));
            if (ok) {
              out.push(combined);
              matched = true;
              matchedRight[ri] = true;
            }
          });
          if (!matched && (join.type === 'left' || join.type === 'full')) {
            out.push(leftRow.concat(table.columns.map(function () { return null; })));
          }
        });
        if (join.type === 'right' || join.type === 'full') {
          table.rows.forEach(function (rightRow, ri) {
            if (!matchedRight[ri]) {
              var leftNulls = [];
              for (var n = 0; n < leftWidth; n++) { leftNulls.push(null); }
              out.push(leftNulls.concat(rightRow.slice()));
            }
          });
        }
      }

      rows = out;
      schema = combinedSchema;
      tables.push(table.name);
    });

    return { schema: schema, rows: rows, tables: tables };
  }

  function displayLabels(schema) {
    var counts = {};
    schema.forEach(function (col) {
      var key = col.name.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    });
    return schema.map(function (col) {
      return counts[col.name.toLowerCase()] > 1 ? col.qualifier + '.' + col.name : col.name;
    });
  }

  function buildSelectPlan(query, schema) {
    var labels = [];
    var parts = [];

    query.items.forEach(function (item) {
      if (item.kind === 'star') {
        schema.forEach(function (col) {
          parts.push({ column: col });
          labels.push(labelFor(col, schema));
        });
        return;
      }

      if (item.kind === 'tableStar') {
        var found = false;
        var wanted = String(item.table).toLowerCase();
        schema.forEach(function (col) {
          if (col.qualifier.toLowerCase() !== wanted && col.table.toLowerCase() !== wanted) { return; }
          found = true;
          parts.push({ column: col });
          labels.push(labelFor(col, schema));
        });
        if (!found) {
          throw new SQLError('There is no table called ' + item.table + ' in this query. Open the Tables panel to see the names.');
        }
        return;
      }

      parts.push({ expr: item.expr });
      var defaultLabel = exprText(item.expr);
      if (!item.alias && item.expr && item.expr.type === 'column' && !item.expr.table) {
        defaultLabel = item.expr.name;
      }
      if (!item.alias && item.expr && item.expr.type === 'column' && item.expr.table) {
        var dupCount = schema.filter(function (c) { return c.name.toLowerCase() === String(item.expr.name).toLowerCase(); }).length;
        defaultLabel = dupCount > 1 ? item.expr.table + '.' + item.expr.name : item.expr.name;
      }
      labels.push(item.alias || defaultLabel);
    });

    return { labels: labels, parts: parts };
  }

  function labelFor(col, schema) {
    var duplicates = schema.filter(function (other) {
      return other.name.toLowerCase() === col.name.toLowerCase();
    }).length;
    return duplicates > 1 ? col.qualifier + '.' + col.name : col.name;
  }

  function applyPlan(plan, ctx) {
    return plan.parts.map(function (part) {
      if (part.column) { return ctx.values[part.column.index]; }
      return evalExpr(part.expr, ctx);
    });
  }

  /* ---------------- set operations (UNION, INTERSECT, EXCEPT) ---------------- */

  function findTopSetOp(sql) {
    var depth = 0;
    var quote = false;
    var i = 0;
    var len = sql.length;
    var keywords = ['UNION', 'INTERSECT', 'EXCEPT'];

    while (i < len) {
      var ch = sql[i];
      if (quote) {
        if (ch === "'" && sql[i + 1] === "'") { i += 2; continue; }
        if (ch === "'") { quote = false; }
        i++;
        continue;
      }
      if (ch === "'") { quote = true; i++; continue; }
      if (ch === '(') { depth++; i++; continue; }
      if (ch === ')') { depth--; i++; continue; }
      if (depth !== 0) { i++; continue; }

      if (/[A-Za-z_]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(sql[i - 1]))) {
        var start = i;
        while (i < len && /[A-Za-z0-9_]/.test(sql[i])) { i++; }
        var word = sql.slice(start, i).toUpperCase();
        if (keywords.indexOf(word) !== -1) {
          var op = word;
          if (word === 'UNION' && /^\s+ALL\b/i.test(sql.slice(i))) {
            op = 'UNION ALL';
            var allMatch = /^\s+ALL\b/i.exec(sql.slice(i));
            i += allMatch[0].length;
          }
          return { left: sql.slice(0, start).trim(), right: sql.slice(i).trim(), op: op };
        }
        continue;
      }

      i++;
    }

    return null;
  }

  function combineSetRows(leftRows, rightRows, op) {
    if (op === 'UNION ALL') { return leftRows.concat(rightRows).map(function (r) { return r.slice(); }); }
    var keyOf = function (row) { return JSON.stringify(row); };
    if (op === 'UNION') {
      var seen = {};
      var out = [];
      leftRows.concat(rightRows).forEach(function (row) {
        var k = keyOf(row);
        if (!seen[k]) { seen[k] = true; out.push(row.slice()); }
      });
      return out;
    }
    if (op === 'INTERSECT') {
      var rightKeys = {};
      rightRows.forEach(function (row) { rightKeys[keyOf(row)] = true; });
      var seenI = {};
      var outI = [];
      leftRows.forEach(function (row) {
        var k = keyOf(row);
        if (rightKeys[k] && !seenI[k]) { seenI[k] = true; outI.push(row.slice()); }
      });
      return outI;
    }
    if (op === 'EXCEPT') {
      var rightKeysE = {};
      rightRows.forEach(function (row) { rightKeysE[keyOf(row)] = true; });
      var seenE = {};
      var outE = [];
      leftRows.forEach(function (row) {
        var k = keyOf(row);
        if (!rightKeysE[k] && !seenE[k]) { seenE[k] = true; outE.push(row.slice()); }
      });
      return outE;
    }
    return leftRows.map(function (r) { return r.slice(); });
  }

  /* ---------------- main entry ---------------- */

  function run(sql) {
    if (!String(sql || '').trim()) {
      throw new SQLError('Write a query first. For example: SELECT * FROM students;');
    }

    var raw = String(sql || '').trim().replace(/;+\s*$/, '');
    var explainMatch = raw.match(/^\s*EXPLAIN(?:\s+QUERY\s+PLAN)?\s+([\s\S]+)$/i);
    if (explainMatch) {
      var inner = explainMatch[1];
      var planOut = run(inner);
      var planRows = [];
      planRows.push(['scan', 'Read rows from the source table or subquery.']);
      (planOut.steps || []).forEach(function (step, i) {
        planRows.push([String(i + 1) + '. ' + step.key, step.explain || step.title || '']);
      });
      planRows.push(['result', (planOut.result && planOut.result.rows ? planOut.result.rows.length : 0) + ' row(s) in the final result.']);
      return {
        steps: [{ key: 'EXPLAIN', title: 'EXPLAIN: query plan', explain: 'This shows the steps the engine will take.', columns: ['step', 'detail'], rows: planRows, count: planRows.length, countLabel: planRows.length + ' plan lines' }],
        used: ['EXPLAIN'],
        result: { columns: ['step', 'detail'], rows: planRows }
      };
    }

    var setOp = findTopSetOp(sql);
    if (setOp) {
      var leftOut = run(setOp.left);
      var rightOut = run(setOp.right);
      var combined = combineSetRows(leftOut.result.rows, rightOut.result.rows, setOp.op);
      var cols = leftOut.result.columns;
      var step = makeStep('UNION', setOp.op + ': combine the two results',
        setOp.op + ' combines ' + leftOut.result.rows.length + ' and ' + rightOut.result.rows.length +
        ' rows into ' + combined.length + ' row' + (combined.length === 1 ? '' : 's') + '.',
        cols, combined, combined.length + ' row' + (combined.length === 1 ? '' : 's'));
      return {
        steps: leftOut.steps.concat(rightOut.steps).concat([step]),
        used: ['UNION'],
        result: { columns: cols, rows: combined }
      };
    }

    var query = parseSQL(sql);

    if (query.where && hasAggregate(query.where)) {
      throw new SQLError(findAggregate(query.where) + '() cannot go in WHERE. Use HAVING after GROUP BY.');
    }

    query.from.joins.forEach(function (join) {
      if (hasAggregate(join.on)) {
        throw new SQLError(findAggregate(join.on) + '() cannot go in ON. Use HAVING after GROUP BY.');
      }
    });

    if (query.groupBy) {
      for (var g = 0; g < query.groupBy.length; g++) {
        if (hasAggregate(query.groupBy[g])) {
          throw new SQLError(findAggregate(query.groupBy[g]) + '() cannot go in GROUP BY. Group by a plain column, not an aggregate.');
        }
      }
    }

    var source = buildSource(query);
    var schema = source.schema;
    var rows = source.rows;
    var labels = displayLabels(schema);
    var steps = [];

    var fromExplain = query.from.joins.length === 0
      ? 'FROM reads all ' + rows.length + ' row' + plural(rows.length) + ' from ' + source.tables[0] + '.'
      : 'FROM joins ' + source.tables.join(', ') + ' into ' + rows.length + ' row' + plural(rows.length) + '.';

    steps.push(makeStep('FROM', 'FROM: read the tables', fromExplain, labels, rows,
      rows.length + ' row' + plural(rows.length)));

    if (query.where) {
      var beforeWhere = rows.length;
      rows = rows.filter(function (row) {
        return isTrue(evalExpr(query.where, { values: row, schema: schema, group: null }));
      });
      steps.push(makeStep('WHERE', 'WHERE: keep matching rows',
        'WHERE keeps ' + rows.length + ' of ' + beforeWhere + ' row' + plural(beforeWhere) + '.',
        labels, rows, rows.length + ' row' + plural(rows.length)));
    }

    var groups = null;
    var groupLabels = null;

    if (query.groupBy) {
      groupLabels = query.groupBy.map(exprText).concat(['rows']);
      var beforeGroups = rows.length;
      var map = {};
      var ordered = [];

      rows.forEach(function (row) {
        var keyValues = query.groupBy.map(function (expr) {
          return evalExpr(expr, { values: row, schema: schema, group: null });
        });
        var key = rowKey(keyValues);
        if (!map[key]) {
          map[key] = { key: keyValues, rows: [] };
          ordered.push(map[key]);
        }
        map[key].rows.push(row);
      });

      groups = ordered;

      if (query.rollup) {
        var groupBySchemaIndices = query.groupBy.map(function (expr) {
          if (expr && expr.type === 'column' && !expr.table) {
            for (var i = 0; i < schema.length; i++) {
              if (schema[i].name.toLowerCase() === String(expr.name).toLowerCase()) { return i; }
            }
          }
          return -1;
        });

        for (var level = query.groupBy.length - 1; level >= 0; level--) {
          var rollupMap = {};
          var rollupOrdered = [];
          rows.forEach(function (row) {
            var keyValues = query.groupBy.map(function (expr, idx) {
              if (idx < level) { return evalExpr(expr, { values: row, schema: schema, group: null }); }
              return null;
            });
            var key = rowKey(keyValues);
            if (!rollupMap[key]) {
              var representative = row.slice();
              for (var r = level; r < query.groupBy.length; r++) {
                var schemaIndex = groupBySchemaIndices[r];
                if (schemaIndex >= 0) { representative[schemaIndex] = null; }
              }
              rollupMap[key] = { key: keyValues, rows: [], representative: representative };
              rollupOrdered.push(rollupMap[key]);
            }
            rollupMap[key].rows.push(row);
          });
          groups = groups.concat(rollupOrdered);
        }
      }

      steps.push(makeStep('GROUP BY', 'GROUP BY: make groups',
        'GROUP BY ' + query.groupBy.map(exprText).join(', ') + ' puts ' + beforeGroups + ' row' + plural(beforeGroups) +
        ' into ' + groups.length + ' group' + plural(groups.length) + '.',
        groupLabels, groupRows(groups), groups.length + ' group' + plural(groups.length)));
    }

    if (query.having) {
      if (!groups) {
        groups = [{ key: [], rows: rows }];
        groupLabels = ['rows'];
      }
      var beforeHaving = groups.length;
      groups = groups.filter(function (group) {
        var representative = (group.representative) ? group.representative : (group.rows[0] || nullRow(schema.length));
        var ctx = {
          values: representative,
          schema: schema,
          group: group.rows
        };
        return isTrue(evalExpr(query.having, ctx));
      });
      steps.push(makeStep('HAVING', 'HAVING: keep matching groups',
        'HAVING keeps ' + groups.length + ' of ' + beforeHaving + ' group' + plural(beforeHaving) + '.',
        groupLabels, groupRows(groups), groups.length + ' group' + plural(groups.length)));
    }

    var selectHasAggregate = query.items.some(function (item) {
      return item.kind === 'expr' && hasAggregate(item.expr);
    }) || query.orderBy.some(function (item) { return hasAggregate(item.expr); });

    if (!groups && selectHasAggregate) {
      groups = [{ key: [], rows: rows }];
      groupLabels = ['rows'];
    }

    var plan = buildSelectPlan(query, schema);
    var outLabels = plan.labels;
    var outRows = [];

    if (groups) {
      groups.forEach(function (group) {
        var representative = (group.representative) ? group.representative : (group.rows[0] || nullRow(schema.length));
        var ctx = {
          values: representative,
          schema: schema,
          group: group.rows
        };
        outRows.push({ values: applyPlan(plan, ctx), ctx: ctx });
      });
    } else {
      rows.forEach(function (row) {
        var ctx = { values: row, schema: schema, group: null };
        outRows.push({ values: applyPlan(plan, ctx), ctx: ctx });
      });
    }

    var selectSource = groups
      ? groups.length + ' group' + plural(groups.length)
      : rows.length + ' row' + plural(rows.length);

    steps.push(makeStep('SELECT', 'SELECT: build the output',
      'SELECT builds ' + outLabels.length + ' output column' + plural(outLabels.length) + ' from ' + selectSource + '.',
      outLabels, outRows.map(function (row) { return row.values; }),
      outRows.length + ' row' + plural(outRows.length)));

    if (query.distinct) {
      var seen = {};
      var kept = [];
      outRows.forEach(function (row) {
        var key = rowKey(row.values);
        if (!seen[key]) { seen[key] = true; kept.push(row); }
      });
      var removed = outRows.length - kept.length;
      var distinctExplain = removed === 0
        ? 'DISTINCT finds no duplicate rows, so all ' + kept.length + ' stay.'
        : 'DISTINCT removes ' + removed + ' duplicate row' + plural(removed) + ' and keeps ' + kept.length + '.';
      outRows = kept;
      steps.push(makeStep('DISTINCT', 'DISTINCT: remove duplicate rows', distinctExplain,
        outLabels, outRows.map(function (row) { return row.values; }),
        outRows.length + ' row' + plural(outRows.length)));
    }

    if (query.orderBy.length) {
      var orderList = query.orderBy.map(function (item) {
        return exprText(item.expr) + (item.dir === 'desc' ? ' (DESC)' : '');
      }).join(', ');

      outRows.forEach(function (row) {
        row.sortKeys = query.orderBy.map(function (item) {
          var node = item.expr;
          if (node.type === 'column' && !node.table) {
            for (var i = 0; i < outLabels.length; i++) {
              if (outLabels[i].toLowerCase() === node.name.toLowerCase()) { return row.values[i]; }
            }
          }
          return evalExpr(node, row.ctx);
        });
      });

      outRows.sort(function (a, b) {
        for (var i = 0; i < query.orderBy.length; i++) {
          var av = a.sortKeys[i];
          var bv = b.sortKeys[i];
          var aNull = av === null || av === undefined;
          var bNull = bv === null || bv === undefined;
          if (aNull || bNull) {
            if (aNull && bNull) { continue; }
            return aNull ? 1 : -1;
          }
          var cmp = compareValues(av, bv);
          if (cmp !== 0) { return query.orderBy[i].dir === 'desc' ? -cmp : cmp; }
        }
        return 0;
      });

      steps.push(makeStep('ORDER BY', 'ORDER BY: sort the rows',
        'ORDER BY sorts the ' + outRows.length + ' row' + plural(outRows.length) + ' by ' + orderList + '.',
        outLabels, outRows.map(function (row) { return row.values; }),
        outRows.length + ' row' + plural(outRows.length)));
    }

    if (query.limit !== null) {
      var beforeLimit = outRows.length;
      outRows = outRows.slice(0, query.limit);
      var limitExplain = beforeLimit <= query.limit
        ? 'LIMIT asks for the first ' + query.limit + ' row' + plural(query.limit) + '. Only ' + beforeLimit + ' exist, so all stay.'
        : 'LIMIT keeps the first ' + outRows.length + ' of ' + beforeLimit + ' rows.';
      steps.push(makeStep('LIMIT', 'LIMIT: cut to ' + query.limit + ' row' + plural(query.limit), limitExplain,
        outLabels, outRows.map(function (row) { return row.values; }),
        outRows.length + ' row' + plural(outRows.length)));
    }

    var used = steps.map(function (step) { return step.key; });

    return {
      steps: steps,
      used: used,
      result: {
        columns: outLabels,
        rows: outRows.map(function (row) { return row.values; })
      }
    };
  }

  global.SQLVisualizer = {
    tables: TABLES,
    run: run,
    parse: parseSQL,
    steps: ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'DISTINCT', 'ORDER BY', 'LIMIT']
  };

})(typeof window !== 'undefined' ? window : globalThis);

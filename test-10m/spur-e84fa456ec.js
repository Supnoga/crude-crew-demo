(() => {
  // node_modules/chess.js/dist/esm/chess.js
  function rootNode(comment) {
    return comment !== null ? { comment, variations: [] } : { variations: [] };
  }
  function node(move, suffix, nag, comment, variations) {
    const node2 = { move, variations };
    if (suffix) {
      node2.suffix = suffix;
    }
    if (nag) {
      node2.nag = nag;
    }
    if (comment !== null) {
      node2.comment = comment;
    }
    return node2;
  }
  function lineToTree(...nodes) {
    const [root, ...rest] = nodes;
    let parent2 = root;
    for (const child of rest) {
      if (child !== null) {
        parent2.variations = [child, ...child.variations];
        child.variations = [];
        parent2 = child;
      }
    }
    return root;
  }
  function pgn(headers, game3) {
    if (game3.marker && game3.marker.comment) {
      let node2 = game3.root;
      while (true) {
        const next = node2.variations[0];
        if (!next) {
          node2.comment = game3.marker.comment;
          break;
        }
        node2 = next;
      }
    }
    return {
      headers,
      root: game3.root,
      result: (game3.marker && game3.marker.result) ?? void 0
    };
  }
  function peg$subclass(child, parent2) {
    function C() {
      this.constructor = child;
    }
    C.prototype = parent2.prototype;
    child.prototype = new C();
  }
  function peg$SyntaxError(message, expected, found, location2) {
    var self = Error.call(this, message);
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(self, peg$SyntaxError.prototype);
    }
    self.expected = expected;
    self.found = found;
    self.location = location2;
    self.name = "SyntaxError";
    return self;
  }
  peg$subclass(peg$SyntaxError, Error);
  function peg$padEnd(str, targetLength, padString) {
    padString = padString || " ";
    if (str.length > targetLength) {
      return str;
    }
    targetLength -= str.length;
    padString += padString.repeat(targetLength);
    return str + padString.slice(0, targetLength);
  }
  peg$SyntaxError.prototype.format = function(sources) {
    var str = "Error: " + this.message;
    if (this.location) {
      var src = null;
      var k;
      for (k = 0; k < sources.length; k++) {
        if (sources[k].source === this.location.source) {
          src = sources[k].text.split(/\r\n|\n|\r/g);
          break;
        }
      }
      var s2 = this.location.start;
      var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s2) : s2;
      var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
      if (src) {
        var e = this.location.end;
        var filler = peg$padEnd("", offset_s.line.toString().length, " ");
        var line2 = src[s2.line - 1];
        var last2 = s2.line === e.line ? e.column : line2.length + 1;
        var hatLen = last2 - s2.column || 1;
        str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line2 + "\n" + filler + " | " + peg$padEnd("", s2.column - 1, " ") + peg$padEnd("", hatLen, "^");
      } else {
        str += "\n at " + loc;
      }
    }
    return str;
  };
  peg$SyntaxError.buildMessage = function(expected, found) {
    var DESCRIBE_EXPECTATION_FNS = {
      literal: function(expectation) {
        return '"' + literalEscape(expectation.text) + '"';
      },
      class: function(expectation) {
        var escapedParts = expectation.parts.map(function(part) {
          return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
        });
        return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
      },
      any: function() {
        return "any character";
      },
      end: function() {
        return "end of input";
      },
      other: function(expectation) {
        return expectation.description;
      }
    };
    function hex(ch) {
      return ch.charCodeAt(0).toString(16).toUpperCase();
    }
    function literalEscape(s2) {
      return s2.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function classEscape(s2) {
      return s2.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function describeExpectation(expectation) {
      return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
    }
    function describeExpected(expected2) {
      var descriptions = expected2.map(describeExpectation);
      var i, j;
      descriptions.sort();
      if (descriptions.length > 0) {
        for (i = 1, j = 1; i < descriptions.length; i++) {
          if (descriptions[i - 1] !== descriptions[i]) {
            descriptions[j] = descriptions[i];
            j++;
          }
        }
        descriptions.length = j;
      }
      switch (descriptions.length) {
        case 1:
          return descriptions[0];
        case 2:
          return descriptions[0] + " or " + descriptions[1];
        default:
          return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
      }
    }
    function describeFound(found2) {
      return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
    }
    return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
  };
  function peg$parse(input, options) {
    options = options !== void 0 ? options : {};
    var peg$FAILED = {};
    var peg$source = options.grammarSource;
    var peg$startRuleFunctions = { pgn: peg$parsepgn };
    var peg$startRuleFunction = peg$parsepgn;
    var peg$c0 = "[";
    var peg$c1 = '"';
    var peg$c2 = "]";
    var peg$c3 = ".";
    var peg$c4 = "O-O-O";
    var peg$c5 = "O-O";
    var peg$c6 = "0-0-0";
    var peg$c7 = "0-0";
    var peg$c8 = "$";
    var peg$c9 = "{";
    var peg$c10 = "}";
    var peg$c11 = ";";
    var peg$c12 = "(";
    var peg$c13 = ")";
    var peg$c14 = "1-0";
    var peg$c15 = "0-1";
    var peg$c16 = "1/2-1/2";
    var peg$c17 = "*";
    var peg$r0 = /^[a-zA-Z]/;
    var peg$r1 = /^[^"]/;
    var peg$r2 = /^[0-9]/;
    var peg$r3 = /^[.]/;
    var peg$r4 = /^[a-zA-Z1-8\-=]/;
    var peg$r5 = /^[+#]/;
    var peg$r6 = /^[!?]/;
    var peg$r7 = /^[^}]/;
    var peg$r8 = /^[^\r\n]/;
    var peg$r9 = /^[ \t\r\n]/;
    var peg$e0 = peg$otherExpectation("tag pair");
    var peg$e1 = peg$literalExpectation("[", false);
    var peg$e2 = peg$literalExpectation('"', false);
    var peg$e3 = peg$literalExpectation("]", false);
    var peg$e4 = peg$otherExpectation("tag name");
    var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
    var peg$e6 = peg$otherExpectation("tag value");
    var peg$e7 = peg$classExpectation(['"'], true, false);
    var peg$e8 = peg$otherExpectation("move number");
    var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
    var peg$e10 = peg$literalExpectation(".", false);
    var peg$e11 = peg$classExpectation(["."], false, false);
    var peg$e12 = peg$otherExpectation("standard algebraic notation");
    var peg$e13 = peg$literalExpectation("O-O-O", false);
    var peg$e14 = peg$literalExpectation("O-O", false);
    var peg$e15 = peg$literalExpectation("0-0-0", false);
    var peg$e16 = peg$literalExpectation("0-0", false);
    var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
    var peg$e18 = peg$classExpectation(["+", "#"], false, false);
    var peg$e19 = peg$otherExpectation("suffix annotation");
    var peg$e20 = peg$classExpectation(["!", "?"], false, false);
    var peg$e21 = peg$otherExpectation("NAG");
    var peg$e22 = peg$literalExpectation("$", false);
    var peg$e23 = peg$otherExpectation("brace comment");
    var peg$e24 = peg$literalExpectation("{", false);
    var peg$e25 = peg$classExpectation(["}"], true, false);
    var peg$e26 = peg$literalExpectation("}", false);
    var peg$e27 = peg$otherExpectation("rest of line comment");
    var peg$e28 = peg$literalExpectation(";", false);
    var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
    var peg$e30 = peg$otherExpectation("variation");
    var peg$e31 = peg$literalExpectation("(", false);
    var peg$e32 = peg$literalExpectation(")", false);
    var peg$e33 = peg$otherExpectation("game termination marker");
    var peg$e34 = peg$literalExpectation("1-0", false);
    var peg$e35 = peg$literalExpectation("0-1", false);
    var peg$e36 = peg$literalExpectation("1/2-1/2", false);
    var peg$e37 = peg$literalExpectation("*", false);
    var peg$e38 = peg$otherExpectation("whitespace");
    var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
    var peg$f0 = function(headers, game3) {
      return pgn(headers, game3);
    };
    var peg$f1 = function(tagPairs) {
      return Object.fromEntries(tagPairs);
    };
    var peg$f2 = function(tagName, tagValue) {
      return [tagName, tagValue];
    };
    var peg$f3 = function(root, marker) {
      return { root, marker };
    };
    var peg$f4 = function(comment, moves) {
      return lineToTree(rootNode(comment), ...moves.flat());
    };
    var peg$f5 = function(san, suffix, nag, comment, variations) {
      return node(san, suffix, nag, comment, variations);
    };
    var peg$f6 = function(nag) {
      return nag;
    };
    var peg$f7 = function(comment) {
      return comment.replace(/[\r\n]+/g, " ");
    };
    var peg$f8 = function(comment) {
      return comment.trim();
    };
    var peg$f9 = function(line2) {
      return line2;
    };
    var peg$f10 = function(result, comment) {
      return { result, comment };
    };
    var peg$currPos = options.peg$currPos | 0;
    var peg$posDetailsCache = [{ line: 1, column: 1 }];
    var peg$maxFailPos = peg$currPos;
    var peg$maxFailExpected = options.peg$maxFailExpected || [];
    var peg$silentFails = options.peg$silentFails | 0;
    var peg$result;
    if (options.startRule) {
      if (!(options.startRule in peg$startRuleFunctions)) {
        throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
      }
      peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
    }
    function peg$literalExpectation(text2, ignoreCase) {
      return { type: "literal", text: text2, ignoreCase };
    }
    function peg$classExpectation(parts, inverted, ignoreCase) {
      return { type: "class", parts, inverted, ignoreCase };
    }
    function peg$endExpectation() {
      return { type: "end" };
    }
    function peg$otherExpectation(description) {
      return { type: "other", description };
    }
    function peg$computePosDetails(pos) {
      var details = peg$posDetailsCache[pos];
      var p;
      if (details) {
        return details;
      } else {
        if (pos >= peg$posDetailsCache.length) {
          p = peg$posDetailsCache.length - 1;
        } else {
          p = pos;
          while (!peg$posDetailsCache[--p]) {
          }
        }
        details = peg$posDetailsCache[p];
        details = {
          line: details.line,
          column: details.column
        };
        while (p < pos) {
          if (input.charCodeAt(p) === 10) {
            details.line++;
            details.column = 1;
          } else {
            details.column++;
          }
          p++;
        }
        peg$posDetailsCache[pos] = details;
        return details;
      }
    }
    function peg$computeLocation(startPos, endPos, offset) {
      var startPosDetails = peg$computePosDetails(startPos);
      var endPosDetails = peg$computePosDetails(endPos);
      var res = {
        source: peg$source,
        start: {
          offset: startPos,
          line: startPosDetails.line,
          column: startPosDetails.column
        },
        end: {
          offset: endPos,
          line: endPosDetails.line,
          column: endPosDetails.column
        }
      };
      return res;
    }
    function peg$fail(expected) {
      if (peg$currPos < peg$maxFailPos) {
        return;
      }
      if (peg$currPos > peg$maxFailPos) {
        peg$maxFailPos = peg$currPos;
        peg$maxFailExpected = [];
      }
      peg$maxFailExpected.push(expected);
    }
    function peg$buildStructuredError(expected, found, location2) {
      return new peg$SyntaxError(
        peg$SyntaxError.buildMessage(expected, found),
        expected,
        found,
        location2
      );
    }
    function peg$parsepgn() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = peg$parsetagPairSection();
      s2 = peg$parsemoveTextSection();
      s0 = peg$f0(s1, s2);
      return s0;
    }
    function peg$parsetagPairSection() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = [];
      s2 = peg$parsetagPair();
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parsetagPair();
      }
      s2 = peg$parse_();
      s0 = peg$f1(s1);
      return s0;
    }
    function peg$parsetagPair() {
      var s0, s2, s4, s6, s7, s8, s10;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 91) {
        s2 = peg$c0;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e1);
        }
      }
      if (s2 !== peg$FAILED) {
        peg$parse_();
        s4 = peg$parsetagName();
        if (s4 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 34) {
            s6 = peg$c1;
            peg$currPos++;
          } else {
            s6 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsetagValue();
            if (input.charCodeAt(peg$currPos) === 34) {
              s8 = peg$c1;
              peg$currPos++;
            } else {
              s8 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s8 !== peg$FAILED) {
              peg$parse_();
              if (input.charCodeAt(peg$currPos) === 93) {
                s10 = peg$c2;
                peg$currPos++;
              } else {
                s10 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e3);
                }
              }
              if (s10 !== peg$FAILED) {
                s0 = peg$f2(s4, s7);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e0);
        }
      }
      return s0;
    }
    function peg$parsetagName() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r0.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e5);
        }
      }
      if (s2 !== peg$FAILED) {
        while (s2 !== peg$FAILED) {
          s1.push(s2);
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
        }
      } else {
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e4);
        }
      }
      return s0;
    }
    function peg$parsetagValue() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r1.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r1.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e7);
          }
        }
      }
      s0 = input.substring(s0, peg$currPos);
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e6);
      }
      return s0;
    }
    function peg$parsemoveTextSection() {
      var s0, s1, s3;
      s0 = peg$currPos;
      s1 = peg$parseline();
      peg$parse_();
      s3 = peg$parsegameTerminationMarker();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      peg$parse_();
      s0 = peg$f3(s1, s3);
      return s0;
    }
    function peg$parseline() {
      var s0, s1, s2, s3;
      s0 = peg$currPos;
      s1 = peg$parsecomment();
      if (s1 === peg$FAILED) {
        s1 = null;
      }
      s2 = [];
      s3 = peg$parsemove();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsemove();
      }
      s0 = peg$f4(s1, s2);
      return s0;
    }
    function peg$parsemove() {
      var s0, s4, s5, s6, s7, s8, s9, s10;
      s0 = peg$currPos;
      peg$parse_();
      peg$parsemoveNumber();
      peg$parse_();
      s4 = peg$parsesan();
      if (s4 !== peg$FAILED) {
        s5 = peg$parsesuffixAnnotation();
        if (s5 === peg$FAILED) {
          s5 = null;
        }
        s6 = [];
        s7 = peg$parsenag();
        while (s7 !== peg$FAILED) {
          s6.push(s7);
          s7 = peg$parsenag();
        }
        s7 = peg$parse_();
        s8 = peg$parsecomment();
        if (s8 === peg$FAILED) {
          s8 = null;
        }
        s9 = [];
        s10 = peg$parsevariation();
        while (s10 !== peg$FAILED) {
          s9.push(s10);
          s10 = peg$parsevariation();
        }
        s0 = peg$f5(s4, s5, s6, s8, s9);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      return s0;
    }
    function peg$parsemoveNumber() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r2.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r2.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
      }
      if (input.charCodeAt(peg$currPos) === 46) {
        s2 = peg$c3;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e10);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parse_();
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r3.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
        }
        s1 = [s1, s2, s3, s4];
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e8);
        }
      }
      return s0;
    }
    function peg$parsesan() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = peg$currPos;
      if (input.substr(peg$currPos, 5) === peg$c4) {
        s2 = peg$c4;
        peg$currPos += 5;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e13);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c5) {
          s2 = peg$c5;
          peg$currPos += 3;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e14);
          }
        }
        if (s2 === peg$FAILED) {
          if (input.substr(peg$currPos, 5) === peg$c6) {
            s2 = peg$c6;
            peg$currPos += 5;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e15);
            }
          }
          if (s2 === peg$FAILED) {
            if (input.substr(peg$currPos, 3) === peg$c7) {
              s2 = peg$c7;
              peg$currPos += 3;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e16);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = peg$currPos;
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = [];
                s5 = input.charAt(peg$currPos);
                if (peg$r4.test(s5)) {
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e17);
                  }
                }
                if (s5 !== peg$FAILED) {
                  while (s5 !== peg$FAILED) {
                    s4.push(s5);
                    s5 = input.charAt(peg$currPos);
                    if (peg$r4.test(s5)) {
                      peg$currPos++;
                    } else {
                      s5 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e17);
                      }
                    }
                  }
                } else {
                  s4 = peg$FAILED;
                }
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            }
          }
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = input.charAt(peg$currPos);
        if (peg$r5.test(s3)) {
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e18);
          }
        }
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s2 = [s2, s3];
        s1 = s2;
      } else {
        peg$currPos = s1;
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e12);
        }
      }
      return s0;
    }
    function peg$parsesuffixAnnotation() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r6.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e20);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (s1.length >= 2) {
          s2 = peg$FAILED;
        } else {
          s2 = input.charAt(peg$currPos);
          if (peg$r6.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e20);
            }
          }
        }
      }
      if (s1.length < 1) {
        peg$currPos = s0;
        s0 = peg$FAILED;
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e19);
        }
      }
      return s0;
    }
    function peg$parsenag() {
      var s0, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 36) {
        s2 = peg$c8;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e22);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$currPos;
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r2.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
        if (s5 !== peg$FAILED) {
          while (s5 !== peg$FAILED) {
            s4.push(s5);
            s5 = input.charAt(peg$currPos);
            if (peg$r2.test(s5)) {
              peg$currPos++;
            } else {
              s5 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e9);
              }
            }
          }
        } else {
          s4 = peg$FAILED;
        }
        if (s4 !== peg$FAILED) {
          s3 = input.substring(s3, peg$currPos);
        } else {
          s3 = s4;
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f6(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e21);
        }
      }
      return s0;
    }
    function peg$parsecomment() {
      var s0;
      s0 = peg$parsebraceComment();
      if (s0 === peg$FAILED) {
        s0 = peg$parserestOfLineComment();
      }
      return s0;
    }
    function peg$parsebraceComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 123) {
        s1 = peg$c9;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e24);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r7.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        if (input.charCodeAt(peg$currPos) === 125) {
          s3 = peg$c10;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e26);
          }
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f7(s2);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e23);
        }
      }
      return s0;
    }
    function peg$parserestOfLineComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 59) {
        s1 = peg$c11;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r8.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        s0 = peg$f8(s2);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e27);
        }
      }
      return s0;
    }
    function peg$parsevariation() {
      var s0, s2, s3, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 40) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e31);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseline();
        if (s3 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 41) {
            s5 = peg$c13;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e32);
            }
          }
          if (s5 !== peg$FAILED) {
            s0 = peg$f9(s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e30);
        }
      }
      return s0;
    }
    function peg$parsegameTerminationMarker() {
      var s0, s1, s3;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.substr(peg$currPos, 3) === peg$c14) {
        s1 = peg$c14;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e34);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c15) {
          s1 = peg$c15;
          peg$currPos += 3;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e35);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.substr(peg$currPos, 7) === peg$c16) {
            s1 = peg$c16;
            peg$currPos += 7;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e36);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 42) {
              s1 = peg$c17;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e37);
              }
            }
          }
        }
      }
      if (s1 !== peg$FAILED) {
        peg$parse_();
        s3 = peg$parsecomment();
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s0 = peg$f10(s1, s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e33);
        }
      }
      return s0;
    }
    function peg$parse_() {
      var s0, s1;
      peg$silentFails++;
      s0 = [];
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        s1 = input.charAt(peg$currPos);
        if (peg$r9.test(s1)) {
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e39);
          }
        }
      }
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e38);
      }
      return s0;
    }
    peg$result = peg$startRuleFunction();
    if (options.peg$library) {
      return (
        /** @type {any} */
        {
          peg$result,
          peg$currPos,
          peg$FAILED,
          peg$maxFailExpected,
          peg$maxFailPos
        }
      );
    }
    if (peg$result !== peg$FAILED && peg$currPos === input.length) {
      return peg$result;
    } else {
      if (peg$result !== peg$FAILED && peg$currPos < input.length) {
        peg$fail(peg$endExpectation());
      }
      throw peg$buildStructuredError(
        peg$maxFailExpected,
        peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
        peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
      );
    }
  }
  var MASK64 = 0xffffffffffffffffn;
  function rotl(x, k) {
    return (x << k | x >> 64n - k) & 0xffffffffffffffffn;
  }
  function wrappingMul(x, y) {
    return x * y & MASK64;
  }
  function xoroshiro128(state) {
    return function() {
      let s0 = BigInt(state & MASK64);
      let s1 = BigInt(state >> 64n & MASK64);
      const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
      s1 ^= s0;
      s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
      s1 = rotl(s1, 37n);
      state = s1 << 64n | s0;
      return result;
    };
  }
  var rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
  var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
  var EP_KEYS = Array.from({ length: 8 }, () => rand());
  var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
  var SIDE_KEY = rand();
  var WHITE = "w";
  var BLACK = "b";
  var PAWN = "p";
  var KNIGHT = "n";
  var BISHOP = "b";
  var ROOK = "r";
  var QUEEN = "q";
  var KING = "k";
  var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var Move = class {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    flags;
    san;
    lan;
    before;
    after;
    constructor(chess2, internal) {
      const { color, piece, from, to, flags, captured, promotion } = internal;
      const fromAlgebraic = algebraic(from);
      const toAlgebraic = algebraic(to);
      this.color = color;
      this.piece = piece;
      this.from = fromAlgebraic;
      this.to = toAlgebraic;
      this.san = chess2["_moveToSan"](internal, chess2["_moves"]({ legal: true }));
      this.lan = fromAlgebraic + toAlgebraic;
      this.before = chess2.fen();
      chess2["_makeMove"](internal);
      this.after = chess2.fen();
      chess2["_undoMove"]();
      this.flags = "";
      for (const flag in BITS) {
        if (BITS[flag] & flags) {
          this.flags += FLAGS[flag];
        }
      }
      if (captured) {
        this.captured = captured;
      }
      if (promotion) {
        this.promotion = promotion;
        this.lan += promotion;
      }
    }
    isCapture() {
      return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
    }
  };
  var EMPTY = -1;
  var FLAGS = {
    NORMAL: "n",
    CAPTURE: "c",
    BIG_PAWN: "b",
    EP_CAPTURE: "e",
    PROMOTION: "p",
    KSIDE_CASTLE: "k",
    QSIDE_CASTLE: "q",
    NULL_MOVE: "-"
  };
  var BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128
  };
  var SEVEN_TAG_ROSTER = {
    Event: "?",
    Site: "?",
    Date: "????.??.??",
    Round: "?",
    White: "?",
    Black: "?",
    Result: "*"
  };
  var SUPLEMENTAL_TAGS = {
    WhiteTitle: null,
    BlackTitle: null,
    WhiteElo: null,
    BlackElo: null,
    WhiteUSCF: null,
    BlackUSCF: null,
    WhiteNA: null,
    BlackNA: null,
    WhiteType: null,
    BlackType: null,
    EventDate: null,
    EventSponsor: null,
    Section: null,
    Stage: null,
    Board: null,
    Opening: null,
    Variation: null,
    SubVariation: null,
    ECO: null,
    NIC: null,
    Time: null,
    UTCTime: null,
    UTCDate: null,
    TimeControl: null,
    SetUp: null,
    FEN: null,
    Termination: null,
    Annotator: null,
    Mode: null,
    PlyCount: null
  };
  var HEADER_TEMPLATE = {
    ...SEVEN_TAG_ROSTER,
    ...SUPLEMENTAL_TAGS
  };
  var Ox88 = {
    a8: 0,
    b8: 1,
    c8: 2,
    d8: 3,
    e8: 4,
    f8: 5,
    g8: 6,
    h8: 7,
    a7: 16,
    b7: 17,
    c7: 18,
    d7: 19,
    e7: 20,
    f7: 21,
    g7: 22,
    h7: 23,
    a6: 32,
    b6: 33,
    c6: 34,
    d6: 35,
    e6: 36,
    f6: 37,
    g6: 38,
    h6: 39,
    a5: 48,
    b5: 49,
    c5: 50,
    d5: 51,
    e5: 52,
    f5: 53,
    g5: 54,
    h5: 55,
    a4: 64,
    b4: 65,
    c4: 66,
    d4: 67,
    e4: 68,
    f4: 69,
    g4: 70,
    h4: 71,
    a3: 80,
    b3: 81,
    c3: 82,
    d3: 83,
    e3: 84,
    f3: 85,
    g3: 86,
    h3: 87,
    a2: 96,
    b2: 97,
    c2: 98,
    d2: 99,
    e2: 100,
    f2: 101,
    g2: 102,
    h2: 103,
    a1: 112,
    b1: 113,
    c1: 114,
    d1: 115,
    e1: 116,
    f1: 117,
    g1: 118,
    h1: 119
  };
  var PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15]
  };
  var PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1]
  };
  var ATTACKS = [
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    24,
    24,
    24,
    24,
    24,
    56,
    0,
    56,
    24,
    24,
    24,
    24,
    24,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20
  ];
  var RAYS = [
    17,
    0,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    16,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    16,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    16,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    -16,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    -16,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    -16,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    0,
    -17
  ];
  var PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
  var SYMBOLS = "pnbrqkPNBRQK";
  var PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
  var RANK_1 = 7;
  var RANK_2 = 6;
  var RANK_7 = 1;
  var RANK_8 = 0;
  var SIDES = {
    [KING]: BITS.KSIDE_CASTLE,
    [QUEEN]: BITS.QSIDE_CASTLE
  };
  var ROOKS = {
    w: [
      { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
    ],
    b: [
      { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
    ]
  };
  var SECOND_RANK = { b: RANK_7, w: RANK_2 };
  var SAN_NULLMOVE = "--";
  function rank(square) {
    return square >> 4;
  }
  function file(square) {
    return square & 15;
  }
  function isDigit(c2) {
    return "0123456789".indexOf(c2) !== -1;
  }
  function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
  }
  function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
  }
  function validateFen(fen) {
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
      return {
        ok: false,
        error: "Invalid FEN: must contain six space-delimited fields"
      };
    }
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
      return {
        ok: false,
        error: "Invalid FEN: move number must be a positive integer"
      };
    }
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
      return {
        ok: false,
        error: "Invalid FEN: half move counter number must be a non-negative integer"
      };
    }
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
    }
    if (/[^kKqQ-]/.test(tokens[2])) {
      return { ok: false, error: "Invalid FEN: castling availability is invalid" };
    }
    if (!/^(w|b)$/.test(tokens[1])) {
      return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
    }
    const rows = tokens[0].split("/");
    if (rows.length !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
      };
    }
    for (let i = 0; i < rows.length; i++) {
      let sumFields = 0;
      let previousWasNumber = false;
      for (let k = 0; k < rows[i].length; k++) {
        if (isDigit(rows[i][k])) {
          if (previousWasNumber) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (consecutive number)"
            };
          }
          sumFields += parseInt(rows[i][k], 10);
          previousWasNumber = true;
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (invalid piece)"
            };
          }
          sumFields += 1;
          previousWasNumber = false;
        }
      }
      if (sumFields !== 8) {
        return {
          ok: false,
          error: "Invalid FEN: piece data is invalid (too many squares in rank)"
        };
      }
    }
    if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
      return { ok: false, error: "Invalid FEN: illegal en-passant square" };
    }
    const kings = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g }
    ];
    for (const { color, regex } of kings) {
      if (!regex.test(tokens[0])) {
        return { ok: false, error: `Invalid FEN: missing ${color} king` };
      }
      if ((tokens[0].match(regex) || []).length > 1) {
        return { ok: false, error: `Invalid FEN: too many ${color} kings` };
      }
    }
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
      return {
        ok: false,
        error: "Invalid FEN: some pawns are on the edge rows"
      };
    }
    return { ok: true };
  }
  function getDisambiguator(move, moves) {
    const from = move.from;
    const to = move.to;
    const piece = move.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
      const ambigFrom = moves[i].from;
      const ambigTo = moves[i].to;
      const ambigPiece = moves[i].piece;
      if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
        ambiguities++;
        if (rank(from) === rank(ambigFrom)) {
          sameRank++;
        }
        if (file(from) === file(ambigFrom)) {
          sameFile++;
        }
      }
    }
    if (ambiguities > 0) {
      if (sameRank > 0 && sameFile > 0) {
        return algebraic(from);
      } else if (sameFile > 0) {
        return algebraic(from).charAt(1);
      } else {
        return algebraic(from).charAt(0);
      }
    }
    return "";
  }
  function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
    const r = rank(to);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
      for (let i = 0; i < PROMOTIONS.length; i++) {
        const promotion = PROMOTIONS[i];
        moves.push({
          color,
          from,
          to,
          piece,
          captured,
          promotion,
          flags: flags | BITS.PROMOTION
        });
      }
    } else {
      moves.push({
        color,
        from,
        to,
        piece,
        captured,
        flags
      });
    }
  }
  function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= "a" && pieceType <= "h") {
      const matches = san.match(/[a-h]\d.*[a-h]\d/);
      if (matches) {
        return void 0;
      }
      return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === "o") {
      return KING;
    }
    return pieceType;
  }
  function strippedSan(move) {
    return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var Chess = class {
    _board = new Array(128);
    _turn = WHITE;
    _header = {};
    _kings = { w: EMPTY, b: EMPTY };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    _hash = 0n;
    // tracks number of times a position has been seen for repetition checking
    _positionCount = /* @__PURE__ */ new Map();
    constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
      this.load(fen, { skipValidation });
    }
    clear({ preserveHeaders = false } = {}) {
      this._board = new Array(128);
      this._kings = { w: EMPTY, b: EMPTY };
      this._turn = WHITE;
      this._castling = { w: 0, b: 0 };
      this._epSquare = EMPTY;
      this._halfMoves = 0;
      this._moveNumber = 1;
      this._history = [];
      this._comments = {};
      this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
      this._hash = this._computeHash();
      this._positionCount = /* @__PURE__ */ new Map();
      this._header["SetUp"] = null;
      this._header["FEN"] = null;
    }
    load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
      let tokens = fen.split(/\s+/);
      if (tokens.length >= 2 && tokens.length < 6) {
        const adjustments = ["-", "-", "0", "1"];
        fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
      }
      tokens = fen.split(/\s+/);
      if (!skipValidation) {
        const { ok, error } = validateFen(fen);
        if (!ok) {
          throw new Error(error);
        }
      }
      const position2 = tokens[0];
      let square = 0;
      this.clear({ preserveHeaders });
      for (let i = 0; i < position2.length; i++) {
        const piece = position2.charAt(i);
        if (piece === "/") {
          square += 8;
        } else if (isDigit(piece)) {
          square += parseInt(piece, 10);
        } else {
          const color = piece < "a" ? WHITE : BLACK;
          this._put({ type: piece.toLowerCase(), color }, algebraic(square));
          square++;
        }
      }
      this._turn = tokens[1];
      if (tokens[2].indexOf("K") > -1) {
        this._castling.w |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("Q") > -1) {
        this._castling.w |= BITS.QSIDE_CASTLE;
      }
      if (tokens[2].indexOf("k") > -1) {
        this._castling.b |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("q") > -1) {
        this._castling.b |= BITS.QSIDE_CASTLE;
      }
      this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
      this._halfMoves = parseInt(tokens[4], 10);
      this._moveNumber = parseInt(tokens[5], 10);
      this._hash = this._computeHash();
      this._updateSetup(fen);
      this._incPositionCount();
    }
    fen({ forceEnpassantSquare = false } = {}) {
      let empty = 0;
      let fen = "";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i]) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          const { color, type: piece } = this._board[i];
          fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
        } else {
          empty++;
        }
        if (i + 1 & 136) {
          if (empty > 0) {
            fen += empty;
          }
          if (i !== Ox88.h1) {
            fen += "/";
          }
          empty = 0;
          i += 8;
        }
      }
      let castling = "";
      if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
        castling += "K";
      }
      if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
        castling += "Q";
      }
      if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
        castling += "k";
      }
      if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
        castling += "q";
      }
      castling = castling || "-";
      let epSquare = "-";
      if (this._epSquare !== EMPTY) {
        if (forceEnpassantSquare) {
          epSquare = algebraic(this._epSquare);
        } else {
          const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
          const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
          for (const square of squares) {
            if (square & 136) {
              continue;
            }
            const color = this._turn;
            if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
              this._makeMove({
                color,
                from: square,
                to: this._epSquare,
                piece: PAWN,
                captured: PAWN,
                flags: BITS.EP_CAPTURE
              });
              const isLegal = !this._isKingAttacked(color);
              this._undoMove();
              if (isLegal) {
                epSquare = algebraic(this._epSquare);
                break;
              }
            }
          }
        }
      }
      return [
        fen,
        this._turn,
        castling,
        epSquare,
        this._halfMoves,
        this._moveNumber
      ].join(" ");
    }
    _pieceKey(i) {
      if (!this._board[i]) {
        return 0n;
      }
      const { color, type } = this._board[i];
      const colorIndex = {
        w: 0,
        b: 1
      }[color];
      const typeIndex = {
        p: 0,
        n: 1,
        b: 2,
        r: 3,
        q: 4,
        k: 5
      }[type];
      return PIECE_KEYS[colorIndex][typeIndex][i];
    }
    _epKey() {
      return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
    }
    _castlingKey() {
      const index = this._castling.w >> 5 | this._castling.b >> 3;
      return CASTLING_KEYS[index];
    }
    _computeHash() {
      let hash = 0n;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i]) {
          hash ^= this._pieceKey(i);
        }
      }
      hash ^= this._epKey();
      hash ^= this._castlingKey();
      if (this._turn === "b") {
        hash ^= SIDE_KEY;
      }
      return hash;
    }
    /*
     * Called when the initial board setup is changed with put() or remove().
     * modifies the SetUp and FEN properties of the header object. If the FEN
     * is equal to the default position, the SetUp and FEN are deleted the setup
     * is only updated if history.length is zero, ie moves haven't been made.
     */
    _updateSetup(fen) {
      if (this._history.length > 0)
        return;
      if (fen !== DEFAULT_POSITION) {
        this._header["SetUp"] = "1";
        this._header["FEN"] = fen;
      } else {
        this._header["SetUp"] = null;
        this._header["FEN"] = null;
      }
    }
    reset() {
      this.load(DEFAULT_POSITION);
    }
    get(square) {
      return this._board[Ox88[square]];
    }
    findPiece(piece) {
      const squares = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (!this._board[i] || this._board[i]?.color !== piece.color) {
          continue;
        }
        if (this._board[i].color === piece.color && this._board[i].type === piece.type) {
          squares.push(algebraic(i));
        }
      }
      return squares;
    }
    put({ type, color }, square) {
      if (this._put({ type, color }, square)) {
        this._updateCastlingRights();
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return true;
      }
      return false;
    }
    _set(sq2, piece) {
      this._hash ^= this._pieceKey(sq2);
      this._board[sq2] = piece;
      this._hash ^= this._pieceKey(sq2);
    }
    _put({ type, color }, square) {
      if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
        return false;
      }
      if (!(square in Ox88)) {
        return false;
      }
      const sq2 = Ox88[square];
      if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq2)) {
        return false;
      }
      const currentPieceOnSquare = this._board[sq2];
      if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
        this._kings[currentPieceOnSquare.color] = EMPTY;
      }
      this._set(sq2, { type, color });
      if (type === KING) {
        this._kings[color] = sq2;
      }
      return true;
    }
    _clear(sq2) {
      this._hash ^= this._pieceKey(sq2);
      delete this._board[sq2];
    }
    remove(square) {
      const piece = this.get(square);
      this._clear(Ox88[square]);
      if (piece && piece.type === KING) {
        this._kings[piece.color] = EMPTY;
      }
      this._updateCastlingRights();
      this._updateEnPassantSquare();
      this._updateSetup(this.fen());
      return piece;
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
      const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
      if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
        this._castling.w &= -65;
      }
      if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
        this._castling.w &= -33;
      }
      if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
        this._castling.b &= -65;
      }
      if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
        this._castling.b &= -33;
      }
      this._hash ^= this._castlingKey();
    }
    _updateEnPassantSquare() {
      if (this._epSquare === EMPTY) {
        return;
      }
      const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
      const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
      const attackers = [currentSquare + 1, currentSquare - 1];
      if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
        return;
      }
      const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
      if (!attackers.some(canCapture)) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
      }
    }
    _attacked(color, square, verbose) {
      const attackers = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i] === void 0 || this._board[i].color !== color) {
          continue;
        }
        const piece = this._board[i];
        const difference = i - square;
        if (difference === 0) {
          continue;
        }
        const index = difference + 119;
        if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
          if (piece.type === PAWN) {
            if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
              if (!verbose) {
                return true;
              } else {
                attackers.push(algebraic(i));
              }
            }
            continue;
          }
          if (piece.type === "n" || piece.type === "k") {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
          const offset = RAYS[index];
          let j = i + offset;
          let blocked = false;
          while (j !== square) {
            if (this._board[j] != null) {
              blocked = true;
              break;
            }
            j += offset;
          }
          if (!blocked) {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
        }
      }
      if (verbose) {
        return attackers;
      } else {
        return false;
      }
    }
    attackers(square, attackedBy) {
      if (!attackedBy) {
        return this._attacked(this._turn, Ox88[square], true);
      } else {
        return this._attacked(attackedBy, Ox88[square], true);
      }
    }
    _isKingAttacked(color) {
      const square = this._kings[color];
      return square === -1 ? false : this._attacked(swapColor(color), square);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(square, attackedBy) {
      return this._attacked(attackedBy, Ox88[square]);
    }
    isCheck() {
      return this._isKingAttacked(this._turn);
    }
    inCheck() {
      return this.isCheck();
    }
    isCheckmate() {
      return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
      return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
      const pieces = {
        b: 0,
        n: 0,
        r: 0,
        q: 0,
        k: 0,
        p: 0
      };
      const bishops = [];
      let numPieces = 0;
      let squareColor = 0;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        squareColor = (squareColor + 1) % 2;
        if (i & 136) {
          i += 7;
          continue;
        }
        const piece = this._board[i];
        if (piece) {
          pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
          if (piece.type === BISHOP) {
            bishops.push(squareColor);
          }
          numPieces++;
        }
      }
      if (numPieces === 2) {
        return true;
      } else if (
        // k vs. kn .... or .... k vs. kb
        numPieces === 3 && (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
      ) {
        return true;
      } else if (numPieces === pieces[BISHOP] + 2) {
        let sum = 0;
        const len = bishops.length;
        for (let i = 0; i < len; i++) {
          sum += bishops[i];
        }
        if (sum === 0 || sum === len) {
          return true;
        }
      }
      return false;
    }
    isThreefoldRepetition() {
      return this._getPositionCount(this._hash) >= 3;
    }
    isDrawByFiftyMoves() {
      return this._halfMoves >= 100;
    }
    isDraw() {
      return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
      const moves = this._moves({ square, piece });
      if (verbose) {
        return moves.map((move) => new Move(this, move));
      } else {
        return moves.map((move) => this._moveToSan(move, moves));
      }
    }
    _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
      const forSquare = square ? square.toLowerCase() : void 0;
      const forPiece = piece?.toLowerCase();
      const moves = [];
      const us = this._turn;
      const them = swapColor(us);
      let firstSquare = Ox88.a8;
      let lastSquare = Ox88.h1;
      let singleSquare = false;
      if (forSquare) {
        if (!(forSquare in Ox88)) {
          return [];
        } else {
          firstSquare = lastSquare = Ox88[forSquare];
          singleSquare = true;
        }
      }
      for (let from = firstSquare; from <= lastSquare; from++) {
        if (from & 136) {
          from += 7;
          continue;
        }
        if (!this._board[from] || this._board[from].color === them) {
          continue;
        }
        const { type } = this._board[from];
        let to;
        if (type === PAWN) {
          if (forPiece && forPiece !== type)
            continue;
          to = from + PAWN_OFFSETS[us][0];
          if (!this._board[to]) {
            addMove(moves, us, from, to, PAWN);
            to = from + PAWN_OFFSETS[us][1];
            if (SECOND_RANK[us] === rank(from) && !this._board[to]) {
              addMove(moves, us, from, to, PAWN, void 0, BITS.BIG_PAWN);
            }
          }
          for (let j = 2; j < 4; j++) {
            to = from + PAWN_OFFSETS[us][j];
            if (to & 136)
              continue;
            if (this._board[to]?.color === them) {
              addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
            } else if (to === this._epSquare) {
              addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
            }
          }
        } else {
          if (forPiece && forPiece !== type)
            continue;
          for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
            const offset = PIECE_OFFSETS[type][j];
            to = from;
            while (true) {
              to += offset;
              if (to & 136)
                break;
              if (!this._board[to]) {
                addMove(moves, us, from, to, type);
              } else {
                if (this._board[to].color === us)
                  break;
                addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
                break;
              }
              if (type === KNIGHT || type === KING)
                break;
            }
          }
        }
      }
      if (forPiece === void 0 || forPiece === KING) {
        if (!singleSquare || lastSquare === this._kings[us]) {
          if (this._castling[us] & BITS.KSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom + 2;
            if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
            }
          }
          if (this._castling[us] & BITS.QSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom - 2;
            if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
            }
          }
        }
      }
      if (!legal || this._kings[us] === -1) {
        return moves;
      }
      const legalMoves = [];
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(us)) {
          legalMoves.push(moves[i]);
        }
        this._undoMove();
      }
      return legalMoves;
    }
    move(move, { strict = false } = {}) {
      let moveObj = null;
      if (typeof move === "string") {
        moveObj = this._moveFromSan(move, strict);
      } else if (move === null) {
        moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
      } else if (typeof move === "object") {
        const moves = this._moves();
        for (let i = 0, len = moves.length; i < len; i++) {
          if (move.from === algebraic(moves[i].from) && move.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move.promotion === moves[i].promotion)) {
            moveObj = moves[i];
            break;
          }
        }
      }
      if (!moveObj) {
        if (typeof move === "string") {
          throw new Error(`Invalid move: ${move}`);
        } else {
          throw new Error(`Invalid move: ${JSON.stringify(move)}`);
        }
      }
      if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
        throw new Error("Null move not allowed when in check");
      }
      const prettyMove = new Move(this, moveObj);
      this._makeMove(moveObj);
      this._incPositionCount();
      return prettyMove;
    }
    _push(move) {
      this._history.push({
        move,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber
      });
    }
    _movePiece(from, to) {
      this._hash ^= this._pieceKey(from);
      this._board[to] = this._board[from];
      delete this._board[from];
      this._hash ^= this._pieceKey(to);
    }
    _makeMove(move) {
      const us = this._turn;
      const them = swapColor(us);
      this._push(move);
      if (move.flags & BITS.NULL_MOVE) {
        if (us === BLACK) {
          this._moveNumber++;
        }
        this._halfMoves++;
        this._turn = them;
        this._epSquare = EMPTY;
        return;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      if (move.captured) {
        this._hash ^= this._pieceKey(move.to);
      }
      this._movePiece(move.from, move.to);
      if (move.flags & BITS.EP_CAPTURE) {
        if (this._turn === BLACK) {
          this._clear(move.to - 16);
        } else {
          this._clear(move.to + 16);
        }
      }
      if (move.promotion) {
        this._clear(move.to);
        this._set(move.to, { type: move.promotion, color: us });
      }
      if (this._board[move.to].type === KING) {
        this._kings[us] = move.to;
        if (move.flags & BITS.KSIDE_CASTLE) {
          const castlingTo = move.to - 1;
          const castlingFrom = move.to + 1;
          this._movePiece(castlingFrom, castlingTo);
        } else if (move.flags & BITS.QSIDE_CASTLE) {
          const castlingTo = move.to + 1;
          const castlingFrom = move.to - 2;
          this._movePiece(castlingFrom, castlingTo);
        }
        this._castling[us] = 0;
      }
      if (this._castling[us]) {
        for (let i = 0, len = ROOKS[us].length; i < len; i++) {
          if (move.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
            this._castling[us] ^= ROOKS[us][i].flag;
            break;
          }
        }
      }
      if (this._castling[them]) {
        for (let i = 0, len = ROOKS[them].length; i < len; i++) {
          if (move.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
            this._castling[them] ^= ROOKS[them][i].flag;
            break;
          }
        }
      }
      this._hash ^= this._castlingKey();
      if (move.flags & BITS.BIG_PAWN) {
        let epSquare;
        if (us === BLACK) {
          epSquare = move.to - 16;
        } else {
          epSquare = move.to + 16;
        }
        if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === PAWN && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === PAWN && this._board[move.to + 1]?.color === them) {
          this._epSquare = epSquare;
          this._hash ^= this._epKey();
        } else {
          this._epSquare = EMPTY;
        }
      } else {
        this._epSquare = EMPTY;
      }
      if (move.piece === PAWN) {
        this._halfMoves = 0;
      } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        this._halfMoves = 0;
      } else {
        this._halfMoves++;
      }
      if (us === BLACK) {
        this._moveNumber++;
      }
      this._turn = them;
      this._hash ^= SIDE_KEY;
    }
    undo() {
      const hash = this._hash;
      const move = this._undoMove();
      if (move) {
        const prettyMove = new Move(this, move);
        this._decPositionCount(hash);
        return prettyMove;
      }
      return null;
    }
    _undoMove() {
      const old = this._history.pop();
      if (old === void 0) {
        return null;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      const move = old.move;
      this._kings = old.kings;
      this._turn = old.turn;
      this._castling = old.castling;
      this._epSquare = old.epSquare;
      this._halfMoves = old.halfMoves;
      this._moveNumber = old.moveNumber;
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      this._hash ^= SIDE_KEY;
      const us = this._turn;
      const them = swapColor(us);
      if (move.flags & BITS.NULL_MOVE) {
        return move;
      }
      this._movePiece(move.to, move.from);
      if (move.piece) {
        this._clear(move.from);
        this._set(move.from, { type: move.piece, color: us });
      }
      if (move.captured) {
        if (move.flags & BITS.EP_CAPTURE) {
          let index;
          if (us === BLACK) {
            index = move.to - 16;
          } else {
            index = move.to + 16;
          }
          this._set(index, { type: PAWN, color: them });
        } else {
          this._set(move.to, { type: move.captured, color: them });
        }
      }
      if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
        let castlingTo, castlingFrom;
        if (move.flags & BITS.KSIDE_CASTLE) {
          castlingTo = move.to + 1;
          castlingFrom = move.to - 1;
        } else {
          castlingTo = move.to - 2;
          castlingFrom = move.to + 1;
        }
        this._movePiece(castlingFrom, castlingTo);
      }
      return move;
    }
    pgn({ newline = "\n", maxWidth = 0 } = {}) {
      const result = [];
      let headerExists = false;
      for (const i in this._header) {
        const headerTag = this._header[i];
        if (headerTag)
          result.push(`[${i} "${this._header[i]}"]` + newline);
        headerExists = true;
      }
      if (headerExists && this._history.length) {
        result.push(newline);
      }
      const appendComment = (moveString2) => {
        const comment = this._comments[this.fen()];
        if (typeof comment !== "undefined") {
          const delimiter = moveString2.length > 0 ? " " : "";
          moveString2 = `${moveString2}${delimiter}{${comment}}`;
        }
        return moveString2;
      };
      const reversedHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      const moves = [];
      let moveString = "";
      if (reversedHistory.length === 0) {
        moves.push(appendComment(""));
      }
      while (reversedHistory.length > 0) {
        moveString = appendComment(moveString);
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (!this._history.length && move.color === "b") {
          const prefix = `${this._moveNumber}. ...`;
          moveString = moveString ? `${moveString} ${prefix}` : prefix;
        } else if (move.color === "w") {
          if (moveString.length) {
            moves.push(moveString);
          }
          moveString = this._moveNumber + ".";
        }
        moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
        this._makeMove(move);
      }
      if (moveString.length) {
        moves.push(appendComment(moveString));
      }
      moves.push(this._header.Result || "*");
      if (maxWidth === 0) {
        return result.join("") + moves.join(" ");
      }
      const strip = function() {
        if (result.length > 0 && result[result.length - 1] === " ") {
          result.pop();
          return true;
        }
        return false;
      };
      const wrapComment = function(width, move) {
        for (const token of move.split(" ")) {
          if (!token) {
            continue;
          }
          if (width + token.length > maxWidth) {
            while (strip()) {
              width--;
            }
            result.push(newline);
            width = 0;
          }
          result.push(token);
          width += token.length;
          result.push(" ");
          width++;
        }
        if (strip()) {
          width--;
        }
        return width;
      };
      let currentWidth = 0;
      for (let i = 0; i < moves.length; i++) {
        if (currentWidth + moves[i].length > maxWidth) {
          if (moves[i].includes("{")) {
            currentWidth = wrapComment(currentWidth, moves[i]);
            continue;
          }
        }
        if (currentWidth + moves[i].length > maxWidth && i !== 0) {
          if (result[result.length - 1] === " ") {
            result.pop();
          }
          result.push(newline);
          currentWidth = 0;
        } else if (i !== 0) {
          result.push(" ");
          currentWidth++;
        }
        result.push(moves[i]);
        currentWidth += moves[i].length;
      }
      return result.join("");
    }
    /**
     * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
     */
    header(...args) {
      for (let i = 0; i < args.length; i += 2) {
        if (typeof args[i] === "string" && typeof args[i + 1] === "string") {
          this._header[args[i]] = args[i + 1];
        }
      }
      return this._header;
    }
    // TODO: value validation per spec
    setHeader(key2, value) {
      this._header[key2] = value ?? SEVEN_TAG_ROSTER[key2] ?? null;
      return this.getHeaders();
    }
    removeHeader(key2) {
      if (key2 in this._header) {
        this._header[key2] = SEVEN_TAG_ROSTER[key2] || null;
        return true;
      }
      return false;
    }
    // return only non-null headers (omit placemarker nulls)
    getHeaders() {
      const nonNullHeaders = {};
      for (const [key2, value] of Object.entries(this._header)) {
        if (value !== null) {
          nonNullHeaders[key2] = value;
        }
      }
      return nonNullHeaders;
    }
    loadPgn(pgn2, { strict = false, newlineChar = "\r?\n" } = {}) {
      if (newlineChar !== "\r?\n") {
        pgn2 = pgn2.replace(new RegExp(newlineChar, "g"), "\n");
      }
      const parsedPgn = peg$parse(pgn2);
      this.reset();
      const headers = parsedPgn.headers;
      let fen = "";
      for (const key2 in headers) {
        if (key2.toLowerCase() === "fen") {
          fen = headers[key2];
        }
        this.header(key2, headers[key2]);
      }
      if (!strict) {
        if (fen) {
          this.load(fen, { preserveHeaders: true });
        }
      } else {
        if (headers["SetUp"] === "1") {
          if (!("FEN" in headers)) {
            throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
          }
          this.load(headers["FEN"], { preserveHeaders: true });
        }
      }
      let node2 = parsedPgn.root;
      while (node2) {
        if (node2.move) {
          const move = this._moveFromSan(node2.move, strict);
          if (move == null) {
            throw new Error(`Invalid move in PGN: ${node2.move}`);
          } else {
            this._makeMove(move);
            this._incPositionCount();
          }
        }
        if (node2.comment !== void 0) {
          this._comments[this.fen()] = node2.comment;
        }
        node2 = node2.variations[0];
      }
      const result = parsedPgn.result;
      if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
        this.setHeader("Result", result);
      }
    }
    /*
     * Convert a move from 0x88 coordinates to Standard Algebraic Notation
     * (SAN)
     *
     * @param {boolean} strict Use the strict SAN parser. It will throw errors
     * on overly disambiguated moves (see below):
     *
     * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
     * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
     * 4. ... Ne7 is technically the valid SAN
     */
    _moveToSan(move, moves) {
      let output = "";
      if (move.flags & BITS.KSIDE_CASTLE) {
        output = "O-O";
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        output = "O-O-O";
      } else if (move.flags & BITS.NULL_MOVE) {
        return SAN_NULLMOVE;
      } else {
        if (move.piece !== PAWN) {
          const disambiguator = getDisambiguator(move, moves);
          output += move.piece.toUpperCase() + disambiguator;
        }
        if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
          if (move.piece === PAWN) {
            output += algebraic(move.from)[0];
          }
          output += "x";
        }
        output += algebraic(move.to);
        if (move.promotion) {
          output += "=" + move.promotion.toUpperCase();
        }
      }
      this._makeMove(move);
      if (this.isCheck()) {
        if (this.isCheckmate()) {
          output += "#";
        } else {
          output += "+";
        }
      }
      this._undoMove();
      return output;
    }
    // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
    _moveFromSan(move, strict = false) {
      let cleanMove = strippedSan(move);
      if (!strict) {
        if (cleanMove === "0-0") {
          cleanMove = "O-O";
        } else if (cleanMove === "0-0-0") {
          cleanMove = "O-O-O";
        }
      }
      if (cleanMove == SAN_NULLMOVE) {
        const res = {
          color: this._turn,
          from: 0,
          to: 0,
          piece: "k",
          flags: BITS.NULL_MOVE
        };
        return res;
      }
      let pieceType = inferPieceType(cleanMove);
      let moves = this._moves({ legal: true, piece: pieceType });
      for (let i = 0, len = moves.length; i < len; i++) {
        if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
          return moves[i];
        }
      }
      if (strict) {
        return null;
      }
      let piece = void 0;
      let matches = void 0;
      let from = void 0;
      let to = void 0;
      let promotion = void 0;
      let overlyDisambiguated = false;
      matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
      if (matches) {
        piece = matches[1];
        from = matches[2];
        to = matches[3];
        promotion = matches[4];
        if (from.length == 1) {
          overlyDisambiguated = true;
        }
      } else {
        matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
        if (matches) {
          piece = matches[1];
          from = matches[2];
          to = matches[3];
          promotion = matches[4];
          if (from.length == 1) {
            overlyDisambiguated = true;
          }
        }
      }
      pieceType = inferPieceType(cleanMove);
      moves = this._moves({
        legal: true,
        piece: piece ? piece : pieceType
      });
      if (!to) {
        return null;
      }
      for (let i = 0, len = moves.length; i < len; i++) {
        if (!from) {
          if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) {
            return moves[i];
          }
        } else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
          return moves[i];
        } else if (overlyDisambiguated) {
          const square = algebraic(moves[i].from);
          if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
            return moves[i];
          }
        }
      }
      return null;
    }
    ascii() {
      let s2 = "   +------------------------+\n";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (file(i) === 0) {
          s2 += " " + "87654321"[rank(i)] + " |";
        }
        if (this._board[i]) {
          const piece = this._board[i].type;
          const color = this._board[i].color;
          const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
          s2 += " " + symbol + " ";
        } else {
          s2 += " . ";
        }
        if (i + 1 & 136) {
          s2 += "|\n";
          i += 8;
        }
      }
      s2 += "   +------------------------+\n";
      s2 += "     a  b  c  d  e  f  g  h";
      return s2;
    }
    perft(depth) {
      const moves = this._moves({ legal: false });
      let nodes = 0;
      const color = this._turn;
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(color)) {
          if (depth - 1 > 0) {
            nodes += this.perft(depth - 1);
          } else {
            nodes++;
          }
        }
        this._undoMove();
      }
      return nodes;
    }
    setTurn(color) {
      if (this._turn == color) {
        return false;
      }
      this.move("--");
      return true;
    }
    turn() {
      return this._turn;
    }
    board() {
      const output = [];
      let row = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i] == null) {
          row.push(null);
        } else {
          row.push({
            square: algebraic(i),
            type: this._board[i].type,
            color: this._board[i].color
          });
        }
        if (i + 1 & 136) {
          output.push(row);
          row = [];
          i += 8;
        }
      }
      return output;
    }
    squareColor(square) {
      if (square in Ox88) {
        const sq2 = Ox88[square];
        return (rank(sq2) + file(sq2)) % 2 === 0 ? "light" : "dark";
      }
      return null;
    }
    history({ verbose = false } = {}) {
      const reversedHistory = [];
      const moveHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (verbose) {
          moveHistory.push(new Move(this, move));
        } else {
          moveHistory.push(this._moveToSan(move, this._moves()));
        }
        this._makeMove(move);
      }
      return moveHistory;
    }
    /*
     * Keeps track of position occurrence counts for the purpose of repetition
     * checking. Old positions are removed from the map if their counts are reduced to 0.
     */
    _getPositionCount(hash) {
      return this._positionCount.get(hash) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
    }
    _decPositionCount(hash) {
      const currentCount = this._positionCount.get(hash) ?? 0;
      if (currentCount === 1) {
        this._positionCount.delete(hash);
      } else {
        this._positionCount.set(hash, currentCount - 1);
      }
    }
    _pruneComments() {
      const reversedHistory = [];
      const currentComments = {};
      const copyComment = (fen) => {
        if (fen in this._comments) {
          currentComments[fen] = this._comments[fen];
        }
      };
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      copyComment(this.fen());
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        this._makeMove(move);
        copyComment(this.fen());
      }
      this._comments = currentComments;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(comment) {
      this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
    }
    /**
     * @deprecated Renamed to `removeComment` for consistency
     */
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      const comment = this._comments[this.fen()];
      delete this._comments[this.fen()];
      return comment;
    }
    getComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        return { fen, comment: this._comments[fen] };
      });
    }
    /**
     * @deprecated Renamed to `removeComments` for consistency
     */
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        const comment = this._comments[fen];
        delete this._comments[fen];
        return { fen, comment };
      });
    }
    setCastlingRights(color, rights) {
      for (const side of [KING, QUEEN]) {
        if (rights[side] !== void 0) {
          if (rights[side]) {
            this._castling[color] |= SIDES[side];
          } else {
            this._castling[color] &= ~SIDES[side];
          }
        }
      }
      this._updateCastlingRights();
      const result = this.getCastlingRights(color);
      return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
    }
    getCastlingRights(color) {
      return {
        [KING]: (this._castling[color] & SIDES[KING]) !== 0,
        [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  };

  // art.js
  var $ = (s2) => document.querySelector(s2);
  var board = $("#board");
  var c = board.getContext("2d");
  var tau = 2 * Math.PI;
  var clamp = (n, a, b) => Math.max(a, Math.min(n, b));
  var dist = (x, y) => Math.hypot(x, y);
  var gold = "#ffc54b";
  var mint = "#57e9ca";
  var paper = "#fff1cc";
  var ink = "#21172c";
  var red = "#ff655e";
  var blue = "#6daeff";
  function box(x, y, w, h, color, r = 0, stroke = "", lw = 2) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    paint(color, stroke, lw);
  }
  function dot(x, y, r, color, stroke = "", lw = 2) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    paint(color, stroke, lw);
  }
  function paint(color, stroke, lw) {
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = lw;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function line(x, y, a, b, color, w = 3) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(a, b);
    c.lineWidth = w;
    c.lineCap = "round";
    c.strokeStyle = color;
    c.stroke();
  }
  function text(t, x, y, size = 24, color = paper, font = "Fredoka", align = "center") {
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.font = size + "px " + font;
    c.fillText(t, x, y);
  }
  function ball(x, y, r, col) {
    const g2 = c.createRadialGradient(x - r * 0.35, y - r * 0.42, 0, x, y, r);
    g2.addColorStop(0, "white");
    g2.addColorStop(0.26, col);
    g2.addColorStop(0.72, col);
    g2.addColorStop(1, "#291934");
    dot(x, y + 3, r, "#140f2077");
    dot(x, y, r, g2, ink, 1);
  }
  function table(color) {
    box(14, 15, 972, 570, "#170f20", 42);
    box(16, 7, 968, 568, "#783728", 42, gold, 5);
    box(31, 21, 938, 540, "#321f30", 31);
    box(47, 37, 906, 508, color, 23, "#0c1826", 5);
    for (let i = 1; i < 8; i++) for (let y of [26, 556]) dot(50 + i * 112.5, y, 4, "#ffe5a0");
  }
  var keys = /* @__PURE__ */ new Set();
  function axis(a, b, k = keys) {
    return +k.has(b) - k.has(a);
  }
  var ac;
  function audioUnlock() {
    try {
      ac ??= new AudioContext();
      if (ac.state === "suspended") ac.resume();
    } catch {
    }
  }
  var silent = false;
  var noiseBuf;
  var knockAt = 0;
  function knock(f = 2600, d = 0.04, vol = 0.2, q = 3) {
    if (silent || !ac || $("#sound").dataset.mute) return;
    if (ac.currentTime - knockAt < 0.012) return;
    knockAt = ac.currentTime;
    if (!noiseBuf) {
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.25 | 0, ac.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    }
    const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), v = ac.createGain();
    src.buffer = noiseBuf;
    bp.type = "bandpass";
    bp.frequency.value = f;
    bp.Q.value = q;
    v.gain.setValueAtTime(clamp(vol, 0.01, 0.8), ac.currentTime);
    v.gain.exponentialRampToValueAtTime(1e-3, ac.currentTime + d);
    src.connect(bp).connect(v).connect(ac.destination);
    src.start(0, Math.random() * 0.15);
    src.stop(ac.currentTime + d + 0.02);
  }
  function beep(f = 370, d = 0.055, type = "sine") {
    if (silent || !ac || $("#sound").dataset.mute) return;
    let o = ac.createOscillator(), v = ac.createGain();
    o.type = type;
    o.frequency.value = f;
    v.gain.setValueAtTime(0.085, ac.currentTime);
    v.gain.exponentialRampToValueAtTime(1e-3, ac.currentTime + d);
    o.connect(v).connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + d);
  }
  // Online high scores (Oliver 19.12.): one retained MQTT message per game on the public broker
  // the co-op lobby already uses. Top 10 [name, score]; higher is better for every board.
  var HS = { ws: null, buf: new Uint8Array(0), boards: {}, loaded: {}, pending: {}, current: "", up: false, wait: 0, ping: 0 };
  var HS_TOPIC = "crudecrew/hs1/";
  function hsStr(t) {
    const b = new TextEncoder().encode(t);
    return [b.length >> 8, b.length & 255, ...b];
  }
  function hsPacket(head, body) {
    const len = [];
    let n = body.length;
    do {
      let d = n & 127;
      n >>= 7;
      len.push(n ? d | 128 : d);
    } while (n);
    return new Uint8Array([head, ...len, ...body]);
  }
  function hsSend(p) {
    if (HS.ws && HS.ws.readyState === 1) HS.ws.send(p);
  }
  function hsConnect() {
    if (HS.ws || typeof WebSocket === "undefined") return;
    let ws;
    try {
      ws = new WebSocket("wss://broker.emqx.io:8084/mqtt", ["mqtt"]);
    } catch {
      return;
    }
    HS.ws = ws;
    ws.binaryType = "arraybuffer";
    ws.onopen = () => {
      const id = "ccspur" + Math.random().toString(36).slice(2, 12);
      hsSend(hsPacket(16, [0, 4, 77, 81, 84, 84, 4, 2, 0, 60, ...hsStr(id)]));
      hsSend(hsPacket(130, [0, 1, ...hsStr(HS_TOPIC + "#"), 0]));
      HS.up = true;
      HS.wait = 0;
      clearInterval(HS.ping);
      HS.ping = setInterval(() => hsSend(new Uint8Array([192, 0])), 45e3);
      // No retained message within a few seconds = that board is still empty.
      setTimeout(() => {
        for (const g in HS.pending) {
          HS.loaded[g] = true;
          hsSubmit(g, HS.pending[g]);
        }
        if (HS.current) hsShow(HS.current);
      }, 5e3);
    };
    ws.onmessage = (e) => {
      const add = new Uint8Array(e.data), all = new Uint8Array(HS.buf.length + add.length);
      all.set(HS.buf);
      all.set(add, HS.buf.length);
      let at = 0;
      while (at + 2 <= all.length) {
        let len = 0, mul = 1, i = at + 1, byte;
        do {
          byte = all[i++];
          len += (byte & 127) * mul;
          mul *= 128;
        } while (byte & 128 && i < all.length);
        if (byte & 128 || i + len > all.length) break;
        const first = all[at], type = first >> 4, body = all.subarray(i, i + len);
        at = i + len;
        if (type !== 3 || body.length < 2) continue;
        const tl = body[0] << 8 | body[1], topic = new TextDecoder().decode(body.subarray(2, 2 + tl));
        const skip = first >> 1 & 3 ? 2 : 0;
        try {
          const list = JSON.parse(new TextDecoder().decode(body.subarray(2 + tl + skip)));
          const game3 = topic.slice(HS_TOPIC.length);
          if (Array.isArray(list) && /^[\w.]{1,20}$/.test(game3))
            HS.boards[game3] = list.filter((r) => Array.isArray(r) && typeof r[0] === "string" && Number.isFinite(r[1])).slice(0, 10).map((r) => [r[0].slice(0, 16), +r[1]]);
          HS.loaded[game3] = true;
          if (HS.pending[game3]) hsSubmit(game3, HS.pending[game3]);
          if (game3 === HS.current) hsShow(HS.current);
        } catch {
        }
      }
      HS.buf = all.slice(at);
    };
    ws.onclose = ws.onerror = () => {
      if (HS.ws !== ws) return;
      HS.ws = null;
      HS.up = false;
      HS.buf = new Uint8Array(0);
      clearInterval(HS.ping);
      HS.wait = Math.min(6e4, (HS.wait || 2500) * 2);
      setTimeout(hsConnect, HS.wait);
    };
  }
  function hsName() {
    const n = String(parent.spurName || "").trim().slice(0, 16);
    return n || "Oilman";
  }
  function hsSubmit(id3, n) { return;
    if (!(n > 0) || !Number.isFinite(n)) return;
    hsConnect();
    if (!HS.loaded[id3] || !HS.up) {
      HS.pending[id3] = Math.max(n, HS.pending[id3] || 0);
      return;
    }
    delete HS.pending[id3];
    const me = hsName(), list = (HS.boards[id3] || []).slice();
    const mine = list.find((r) => r[0] === me);
    if (mine && mine[1] >= n) return;
    if (mine) mine[1] = n;
    else list.push([me, n]);
    list.sort((a, b) => b[1] - a[1]);
    const top = list.slice(0, 10);
    if (!top.some((r) => r[0] === me)) return;
    HS.boards[id3] = top;
    hsSend(hsPacket(49, [...hsStr(HS_TOPIC + id3), ...new TextEncoder().encode(JSON.stringify(top))]));
    if (id3 === HS.current) hsShow(id3);
  }
  function hsShow(id3) {
    HS.current = id3;
    let box = document.getElementById("hs");
    if (!box) {
      box = document.createElement("div");
      box.id = "hs";
      box.style.cssText = "position:fixed;right:14px;top:64px;min-width:170px;padding:10px 14px;border-radius:12px;background:#21152fd9;color:#f6e7c8;font:600 13px/1.5 Fredoka,sans-serif;pointer-events:none;z-index:5;box-shadow:0 3px 10px #0006";
      document.body.append(box);
    }
    const list = HS.boards[id3];
    box.hidden = !id3;
    if (!id3) return;
    box.replaceChildren();
    const head = document.createElement("div");
    head.textContent = "ONLINE TOP 10";
    head.style.cssText = "font:20px Bangers,sans-serif;letter-spacing:1px;color:#ffcf5a";
    box.append(head);
    if (!list || !list.length) {
      const empty = document.createElement("div");
      empty.textContent = HS.up ? "No scores yet. Be the first!" : "Connecting…";
      box.append(empty);
      return;
    }
    list.forEach(([name, n], k) => {
      const row = document.createElement("div");
      row.textContent = k + 1 + ". " + name + "  ·  " + (Number.isInteger(n) ? n : n.toFixed(2));
      if (name === hsName()) row.style.color = "#57e9ca";
      box.append(row);
    });
  }
  function record(id3, n) {
    let best2 = n;
    try {
      best2 = Math.max(n, Number(localStorage.getItem("spur." + id3)) || 0);
      if (best2 === n && n > 0) localStorage.setItem("spur." + id3, String(n));
    } catch {
    }
    hsConnect();
    if (HS.current !== id3) hsShow(id3);
    hsSubmit(id3, n);
    return best2;
  }
  function bounce(b, x, y, r, push = 0, rest = 0.94) {
    let dx = b.x - x, dy = b.y - y, d = dist(dx, dy);
    if (d >= r || !d) return false;
    dx /= d;
    dy /= d;
    b.x = x + dx * r;
    b.y = y + dy * r;
    let v = b.vx * dx + b.vy * dy;
    if (v < 0 || push) {
      let j = push - (1 + rest) * Math.min(0, v);
      b.vx += dx * j;
      b.vy += dy * j;
      return true;
    }
    return false;
  }
  function segment(b, x, y, u, v, r, kick = 0) {
    let a = u - x, h = v - y, t = clamp(((b.x - x) * a + (b.y - y) * h) / (a * a + h * h || 1), 0, 1);
    return bounce(b, x + t * a, y + t * h, r, kick);
  }

  // tables.js
  var nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  function dartAt(x, y) {
    const d = dist(x - 500, y - 300), n = nums[Math.floor((Math.atan2(y - 300, x - 500) + Math.PI / 2 + tau + tau / 40) / (tau / 20)) % 20];
    if (d > 242) return 0;
    if (d < 10) return 50;
    if (d < 23) return 25;
    return n * (d > 229 ? 2 : d >= 140 && d <= 153 ? 3 : 1);
  }
  function face() {
    dot(500, 300, 292, ink, "#cc843f", 8);
    const bezel = c.createLinearGradient(0, 15, 0, 585);
    bezel.addColorStop(0, "#374055");
    bezel.addColorStop(0.48, "#141422");
    bezel.addColorStop(1, "#302638");
    dot(500, 300, 285, bezel, "#ffe19f", 4);
    dot(500, 300, 245, "", "#ffcc71", 3);
    for (let j = 0; j < 20; j++) {
      let a = j * tau / 20 - Math.PI / 2;
      for (let [r, h, ring] of [
        [23, 140, 0],
        [140, 153, 1],
        [153, 229, 0],
        [229, 242, 1]
      ]) {
        c.beginPath();
        c.arc(500, 300, h, a - tau / 40, a + tau / 40);
        c.arc(500, 300, r, a + tau / 40, a - tau / 40, true);
        c.closePath();
        c.fillStyle = ring ? j % 2 ? "#11aa7b" : "#df3838" : j % 2 ? "#f4dda9" : "#25222c";
        c.fill();
        c.strokeStyle = "#e7d4a9";
        c.lineWidth = 1.5;
        c.stroke();
      }
      const bolt = a + tau / 40;
      dot(500 + 280 * Math.cos(bolt), 300 + 280 * Math.sin(bolt), 3, gold);
      text(nums[j], 500 + 265 * Math.cos(a), 301 + 265 * Math.sin(a), 29, paper);
    }
    dot(500, 300, 23, "#009b65", paper);
    dot(500, 300, 10, "#da3734", paper);
  }
  function impact(s2) {
    const [x, y] = s2.sight || s2.aim;
    if (s2.easy || s2.ai && s2.turn === 1) return [x, y];
    if (s2.hold < 0.17) return [x, 650];
    const drift = s2.power < 0.56 ? 0.56 - s2.power : s2.power > 0.76 ? 0.76 - s2.power : 0;
    return [x, y + drift * 295];
  }
  var darts = {
    name: "Darts",
    tip: "Hold the mouse, aim with the crosshair and release in the green band. Each player throws three times.",
    init: () => ({
      turn: 0,
      points: [301, 301],
      marks: [],
      start: 301,
      msg: "Get down to exactly zero.",
      hold: 0
    }),
    event(s2, e) {
      if (e.type === "down") {
        s2.aim = [e.x, e.y];
        s2.hold = 0;
        s2.phase = Math.random() * tau;
        s2.sight = null;
      }
      if (s2.aim && e.type === "move") s2.aim = [e.x, e.y];
      if (e.type !== "up" || !s2.aim) return;
      let [x, y] = impact(s2);
      s2.aim = s2.sight = null;
      let v = dartAt(x, y);
      if (s2.next) {
        s2.marks = [];
        s2.next = false;
      }
      s2.marks.push([x, y, v, s2.turn]);
      knock(v ? 420 : 160, 0.09, 0.5, 1.5);
      let t = s2.turn;
      s2.points[t] -= v;
      s2.msg = "Player " + (t + 1) + "  \xB7  " + v + " pts";
      if (y === 650) s2.msg = "Throw too weak. Hold the mouse longer.";
      if (!s2.points[t]) s2.done = "Player " + (t + 1) + " wins!";
      else if (s2.points[t] < 0 || s2.marks.length === 3) {
        if (s2.points[t] < 0) {
          s2.points[t] = s2.start;
          s2.msg = "Bust! The round's points go back.";
        }
        s2.turn = 1 - t;
        s2.next = true;
        s2.start = s2.points[s2.turn];
      }
    },
    tick(s2, dt) {
      // the third dart stays 1.2 s to be seen, then all three are pulled out (same as native/games/darts.gd)
      s2.look = s2.next ? (s2.look || 0) + dt : 0;
      if (s2.look > 1.2) {
        s2.marks = [];
        s2.next = false;
      }
      if (s2.aim) {
        s2.hold += dt;
        const t = s2.hold;
        const r = s2.easy ? 3 : 20 + Math.min(28, t * 8);
        s2.power = (1 - Math.cos(t * 3.6)) / 2;
        s2.sight = [
          s2.aim[0] + Math.sin(5 * t + s2.phase) * r,
          s2.aim[1] + Math.sin(6.7 * t + s2.phase * 2) * r * 0.83
        ];
      }
    },
    draw(s2) {
      face();
      if (s2.bounty) highlightTarget(s2);
      for (let i = 0; !s2.bounty && i < 2; i++) {
        let x = i ? 894 : 105;
        text("PLAYER " + (i + 1), x, 195, 27, i ? gold : mint, "Bangers");
        text(s2.points[i], x, 254, 64, i ? gold : mint, "Bangers");
        if (s2.turn === i) text("TO MOVE", x, 315, 24, paper, "Bangers");
      }
      for (let [x, y, v, t] of s2.marks) {
        line(x + 3, y + 3, x + 18, y - 18, "#21152f77", 7);
        line(x, y, x + 14, y - 25, ink, 7);
        line(x, y, x + 14, y - 25, paper, 3);
        c.save();
        c.translate(x + 14, y - 25);
        c.rotate(0.52);
        box(-6, -9, 12, 17, t ? gold : mint, 3, ink, 2);
        line(0, -10, 0, 7, paper, 2);
        c.restore();
      }
      if (!s2.easy) {
        const power = s2.aim ? s2.power || 0 : 0;
        text("POWER", 892, 372, 30, paper, "Bangers");
        box(806, 398, 172, 36, "#513444", 12, ink, 2);
        box(806 + 172 * 0.56, 398, 172 * 0.2, 36, mint, 6);
        box(801 + 172 * power, 388, 10, 56, paper, 4, ink, 2);
      }
      if (s2.sight) {
        let [x, y] = s2.sight;
        if (!s2.easy) {
          // Power ring right around the sight: release while the white tip is in the green part.
          const top = -Math.PI / 2, good = s2.power >= 0.56 && s2.power <= 0.76;
          c.lineCap = "round";
          for (const [from, to, col, w] of [[0, 1, "#21152fcc", 20], [0.56, 0.76, mint, 14], [0, s2.power, good ? mint : paper, 8]]) {
            if (to <= from) continue;
            c.beginPath();
            c.arc(x, y, 54, top + from * tau, top + to * tau);
            c.strokeStyle = col;
            c.lineWidth = w;
            c.stroke();
          }
          c.lineCap = "butt";
          dot(x + Math.cos(top + s2.power * tau) * 54, y + Math.sin(top + s2.power * tau) * 54, 11, paper, ink, 3);
        }
        dot(x, y, 13, "", s2.easy || s2.power >= 0.56 && s2.power <= 0.76 ? mint : gold, 3);
        line(x - 17, y, x + 17, y, ink);
        line(x, y - 17, x, y + 17, ink);
      }
      text(s2.marks.map((m) => m[2]).join(" + "), 105, 415, 22);
    },
    score: (s2) => "301  ·  Player " + (1 + s2.turn)
  };
  var pockets = [
    [50, 40],
    [500, 40],
    [950, 40],
    [50, 542],
    [500, 542],
    [950, 542]
  ];
  var colors = [paper, "#ffb611", "#2963dc", "#ed352e", "#994bd6", "#ff8521", "#189e61", "#a33742", "#222032"];
  var R2 = 26;
  function rack() {
    let balls = [{ x: 270, y: 291, n: 0 }], order = [1, 10, 2, 11, 8, 3, 4, 12, 5, 13, 6, 14, 7, 15, 9];
    for (let j = 0; j < 5; j++)
      for (let k = 0; k <= j; k++)
        balls.push({ x: 650 + j * 22.6, y: 291 + (k - j / 2) * 26.1, n: order.shift() });
    for (let b of balls) b.vx = b.vy = 0;
    return balls;
  }
  var group = (n) => n === 8 || !n ? -1 : +(n > 8);
  var groupName = (g2) => g2 ? "Stripes" : "Solids";
  function target(s2) {
    let g2 = s2.groups[s2.turn];
    return g2 < 0 ? -1 : s2.balls.some((b) => !b.gone && group(b.n) === g2) ? g2 : 2;
  }
  function freeSpot(s2, x, y, ignore) {
    return x > 64 && x < 936 && y > 54 && y < 528 && !s2.balls.some((o) => o !== ignore && !o.gone && dist(o.x - x, o.y - y) < 27) && !pockets.some(([px, py]) => dist(px - x, py - y) < 34);
  }
  function settle(s2) {
    if (s2.trick) return settleTrick(s2);
    const t = s2.turn;
    let note = "";
    if (s2.shots === 1 && s2.pots.includes(8)) {
      const eight = s2.balls.find((b) => b.n === 8);
      let x = 650;
      while (!freeSpot(s2, x, 291, eight) && x < 900) x += 27;
      Object.assign(eight, { x, y: 291, vx: 0, vy: 0, gone: false });
      s2.pots = s2.pots.filter((n) => n !== 8);
      note = "The 8 ball from the break goes back on the table.  ";
    }
    const pots = s2.pots, miss = s2.first == null || s2.white || (s2.goal === 2 ? s2.first !== 8 : s2.first === 8 || s2.goal !== -1 && group(s2.first) !== s2.goal);
    if (pots.includes(8)) {
      let win = !miss && s2.goal === 2 ? t : 1 - t;
      s2.winner = win;
      const who = s2.ai ? win ? "The saloon wins" : "You win!" : "Player " + (win + 1) + " wins";
      s2.done = who + (win !== t ? s2.white ? " • cue ball went down with the 8" : " • 8 ball too early / foul" : "");
      return;
    }
    if (!miss && s2.goal === -1 && pots.some((n) => n !== 8)) s2.groups = [group(pots.find((n) => n !== 8)) ^ t, 1 - (group(pots.find((n) => n !== 8)) ^ t)];
    if (miss || !pots.some((n) => group(n) === s2.groups[t])) s2.turn = 1 - t;
    const why = s2.first == null ? "you hit nothing" : s2.white ? "cue ball in the pocket" : "first ball hit wasn't yours";
    s2.msg = note + (miss ? "Foul (" + why + "). " + (s2.ai && s2.turn ? "Saloon" : "Opponent") + " places the cue ball." : pots.length ? "Pocketed  ·  " + pots.join(", ") + (s2.turn === t ? "  ·  you go again" : "") : "Opponent's turn.");
    if (s2.ai && s2.turn === 1 && !miss) s2.msg = pots.length && t === 1 ? "The saloon sank " + pots.join(", ") + " and keeps playing." : s2.msg;
    if (miss) {
      s2.place = true;
      s2.balls[0].gone = true;
    }
    s2.roll = false;
  }
  function poolGuide(s2) {
    const b = s2.balls[0];
    if (!s2.pull || b.gone) return null;
    let dx = b.x - s2.pull[0], dy = b.y - s2.pull[1], d = dist(dx, dy);
    if (d < 9) return null;
    dx /= d;
    dy /= d;
    let near = Infinity, hit = null;
    for (const o of s2.balls) {
      if (o === b || o.gone) continue;
      const ox = o.x - b.x, oy = o.y - b.y, along = ox * dx + oy * dy;
      if (along <= 0) continue;
      const side = ox * ox + oy * oy - along * along;
      if (side >= R2 * R2) continue;
      const k = along - Math.sqrt(R2 * R2 - side);
      if (k < near) {
        near = k;
        hit = o;
      }
    }
    let wall = Infinity;
    if (dx) wall = Math.min(wall, ((dx > 0 ? 937 : 63) - b.x) / dx);
    if (dy) wall = Math.min(wall, ((dy > 0 ? 529 : 53) - b.y) / dy);
    const k = Math.min(near, wall), guide = { x: b.x, y: b.y, dx, dy, gx: b.x + dx * k, gy: b.y + dy * k, hit: near < wall ? hit : null, power: Math.min(1, d / 245) };
    if (guide.hit) {
      let nx = hit.x - guide.gx, ny = hit.y - guide.gy, n = dist(nx, ny) || 1;
      guide.nx = nx / n;
      guide.ny = ny / n;
      const goal = s2.groups[s2.turn] < 0 ? -1 : target(s2);
      guide.ok = goal === 2 ? hit.n === 8 : goal === -1 ? hit.n !== 8 : group(hit.n) === goal;
    }
    return guide;
  }
  function drawGuide(s2) {
    const g2 = poolGuide(s2);
    if (!g2) return;
    c.setLineDash([10, 8]);
    line(g2.x, g2.y, g2.gx, g2.gy, "#fffae5dd", 3);
    c.setLineDash([]);
    dot(g2.gx, g2.gy, 13, "#ffffff22", "#fffae5", 2.5);
    if (g2.hit) {
      const col = g2.ok ? mint : red, len = 70 + 190 * g2.power;
      line(g2.hit.x, g2.hit.y, g2.hit.x + g2.nx * len, g2.hit.y + g2.ny * len, col, 4);
      dot(g2.hit.x, g2.hit.y, 16, "", col, 3);
      let tx = g2.dx - g2.nx * (g2.dx * g2.nx + g2.dy * g2.ny), ty = g2.dy - g2.ny * (g2.dx * g2.nx + g2.dy * g2.ny), tl = dist(tx, ty);
      if (tl > 0.08) line(g2.gx, g2.gy, g2.gx + tx / tl * 46 * tl, g2.gy + ty / tl * 46 * tl, "#fffae588", 2);
    }
  }
  function poolStep(s2, h) {
    for (let b of s2.balls) {
      if (b.gone) continue;
      b.x += b.vx * h;
      b.y += b.vy * h;
      if (pockets.some(([x, y]) => dist(b.x - x, b.y - y) < (x === 500 ? 25 : 28))) {
        b.gone = true;
        b.vx = b.vy = 0;
        if (s2.trick && b.n) s2.sunkAt = pockets.findIndex(([x, y]) => dist(b.x - x, b.y - y) < 30);
        if (!b.n) s2.white = true;
        else s2.pots.push(b.n);
        knock(170, 0.22, 0.5, 1.2);
        beep(118, 0.13);
        continue;
      }
      for (let [a, v, min, max] of [
        ["x", "vx", 63, 937],
        ["y", "vy", 53, 529]
      ]) {
        if (b[a] < min || b[a] > max) {
          b[a] = clamp(b[a], min, max);
          knock(650, 0.07, Math.abs(b[v]) / 2600, 1.4);
          b[v] *= -0.8;
          const other = v === "vx" ? "vy" : "vx";
          b[other] *= 0.96;
          s2.rails = (s2.rails || 0) + 1;
        }
      }
      let speed = dist(b.vx, b.vy), damp = speed ? Math.max(0, 1 - h * (0.55 + 62 / speed)) : 0;
      b.vx *= damp;
      b.vy *= damp;
    }
    for (let i = 0; i < s2.balls.length; i++)
      for (let j = i + 1; j < s2.balls.length; j++) {
        let a = s2.balls[i], b = s2.balls[j];
        if (a.gone || b.gone) continue;
        let x = b.x - a.x, y = b.y - a.y, d = dist(x, y);
        if (d >= R2 || !d) continue;
        x /= d;
        y /= d;
        let v = (a.vx - b.vx) * x + (a.vy - b.vy) * y, p = (R2 - d) / 2;
        a.x -= p * x;
        a.y -= p * y;
        b.x += p * x;
        b.y += p * y;
        if (v > 0) {
          if (!i && s2.first == null) s2.first = b.n;
          knock(3300, 0.035, v / 1500, 2.5);
          v *= 0.97;
          a.vx -= x * v;
          a.vy -= y * v;
          b.vx += x * v;
          b.vy += y * v;
        }
      }
  }
  var pool = {
    name: "Pool",
    tip: "Click and drag back from the cue ball, release = shot. The line shows where the hit ball goes. Sink your group, then the 8.",
    init: () => ({ turn: 0, balls: rack(), groups: [-1, -1], shots: 0, msg: "Break! The first colored ball sunk decides the groups." }),
    event(s2, e) {
      if (s2.roll) return;
      let b = s2.balls[0];
      if (s2.place) {
        if (e.type === "down" && freeSpot(s2, e.x, e.y, b)) {
          Object.assign(b, { x: e.x, y: e.y, gone: false, vx: 0, vy: 0 });
          s2.place = false;
          s2.msg = "The cue ball is on the table. Aim and play.";
        }
        return;
      }
      if (e.type === "down" || s2.pull && e.type === "move") s2.pull = [e.x, e.y];
      if (e.type === "up" && s2.pull) {
        s2.pull = null;
        let dx = b.x - e.x, dy = b.y - e.y, d = dist(dx, dy);
        if (d < 9) return;
        let v = Math.min(1500, 6.1 * d) / d;
        b.vx = dx * v;
        b.vy = dy * v;
        Object.assign(s2, {
          stroke: 0.18,
          shot: [b.x, b.y, e.x, e.y],
          roll: true,
          pots: [],
          first: null,
          white: false,
          rails: 0,
          goal: target(s2),
          shots: (s2.shots || 0) + 1,
          msg: ""
        });
        knock(1900, 0.03, 0.15 + Math.min(d, 245) / 700, 2);
      }
    },
    tick(s2, dt) {
      if (!s2.roll) return;
      if (s2.stroke > 0) {
        s2.stroke -= dt;
        return;
      }
      const h = dt / 3;
      for (let step = 0; step < 3; step++) poolStep(s2, h);
      if (s2.balls.every((b) => b.gone || dist(b.vx, b.vy) < 1)) settle(s2);
    },
    draw(s2) {
      table("#12785f");
      for (let [x, y] of pockets) dot(x, y, 24, "#0e1221", "#48262b", 4);
      if (s2.trick) markPocket(s2);
      for (let b of s2.balls) {
        if (b.gone) continue;
        let col = colors[b.n > 8 ? b.n - 8 : b.n];
        ball(b.x, b.y, 13, b.n > 8 ? paper : col);
        if (b.n) {
          if (b.n > 8) box(b.x - 11, b.y - 6, 22, 12, col, 4);
          dot(b.x, b.y, 7, "white");
          text(b.n, b.x, b.y, 11, ink);
        }
      }
      drawGuide(s2);
      if (s2.pull) {
        let a = s2.balls[0], p = Math.min(1, dist(s2.pull[0] - a.x, s2.pull[1] - a.y) / 245);
        box(355, 582, 290, 10, ink, 4);
        box(355, 582, 290 * p, 10, mint, 4);
      }
    },
    score(s2) {
      const g2 = s2.groups[s2.turn];
      const who = s2.ai ? s2.turn ? "Saloon" : "You" : "Player " + (s2.turn + 1);
      if (g2 < 0) return who + "  ·  open table";
      const left = s2.balls.filter((b) => !b.gone && group(b.n) === g2).length;
      return who + "  \xB7  " + (left ? groupName(g2) + " (left " + left + ")" : "Black 8");
    }
  };
  function poolSim(s2, px, py) {
    const t = JSON.parse(JSON.stringify(s2));
    t.pull = null;
    silent = true;
    pool.event(t, { type: "down", x: px, y: py });
    pool.event(t, { type: "up", x: px, y: py });
    t.stroke = 0;
    for (let n = 0; t.roll && n < 2400; n++) {
      poolStep(t, 1 / 360);
      poolStep(t, 1 / 360);
      poolStep(t, 1 / 360);
      if (t.balls.every((b) => b.gone || dist(b.vx, b.vy) < 1)) settle(t);
    }
    silent = false;
    return t;
  }
  function pathClear(s2, x, y, u, v, skip) {
    const a = u - x, h = v - y, l2 = a * a + h * h || 1;
    return !s2.balls.some((o) => {
      if (o.gone || skip.includes(o)) return false;
      const t = clamp(((o.x - x) * a + (o.y - y) * h) / l2, 0, 1);
      return dist(o.x - x - t * a, o.y - y - t * h) < R2 - 0.5;
    });
  }
  function poolPlans(s2, cx, cy) {
    const cue = s2.balls[0], goal = target(s2), plans = [];
    const legal = s2.balls.filter((o) => !o.gone && o.n && (goal === 2 ? o.n === 8 : goal === -1 ? o.n !== 8 : group(o.n) === goal));
    for (const o of legal) {
      for (const [px, py] of pockets) {
        let tx = px - o.x, ty = py - o.y;
        const d2 = dist(tx, ty);
        tx /= d2;
        ty /= d2;
        const gx = o.x - tx * R2, gy = o.y - ty * R2;
        let ax = gx - cx, ay = gy - cy;
        const d1 = dist(ax, ay);
        if (d1 < 2) continue;
        ax /= d1;
        ay /= d1;
        const cut = ax * tx + ay * ty;
        if (cut < 0.3) continue;
        if (!pathClear(s2, cx, cy, gx, gy, [cue, o]) || !pathClear(s2, o.x, o.y, px, py, [cue, o])) continue;
        const need = Math.sqrt(2 * 62 * (d2 + 60)) * 1.25 / cut, speed = clamp(Math.sqrt(need * need + 2 * 62 * d1) * 1.2, 380, 1450);
        plans.push({ ax, ay, speed, rank: cut * cut / (d1 + d2 * 1.5 + 200) });
      }
      const dx = o.x - cx, dy = o.y - cy, d = dist(dx, dy);
      if (d > 1 && pathClear(s2, cx, cy, o.x, o.y, [cue, o])) plans.push({ ax: dx / d, ay: dy / d, speed: 900, rank: 0 });
    }
    return plans.sort((a, b) => b.rank - a.rank);
  }
  function poolBot(s2) {
    if (s2.roll) return;
    const cue = s2.balls[0], me = s2.turn;
    if (s2.botShot) {
      const [x, y] = s2.botShot;
      s2.botShot = null;
      pool.event(s2, { type: "up", x, y });
      return;
    }
    if (s2.place) {
      const goal = target(s2), spots = [];
      for (const o of s2.balls) {
        if (o.gone || !o.n || (goal === 2 ? o.n !== 8 : goal !== -1 && group(o.n) !== goal) || goal !== 2 && o.n === 8) continue;
        for (const [px, py] of pockets) {
          let tx = px - o.x, ty = py - o.y, d = dist(tx, ty);
          for (const back of [110, 170, 240]) spots.push([o.x - tx / d * (R2 + back), o.y - ty / d * (R2 + back)]);
        }
      }
      spots.push([270, 291], [500, 200], [500, 380]);
      const spot = spots.find(([x, y]) => freeSpot(s2, x, y, cue)) || [270, 291];
      let tries = 0, [x, y] = spot;
      while (!freeSpot(s2, x, y, cue) && tries++ < 200) {
        x = 80 + Math.random() * 840;
        y = 70 + Math.random() * 440;
      }
      pool.event(s2, { type: "down", x, y });
      return;
    }
    const plans = poolPlans(s2, cue.x, cue.y).slice(0, 10);
    let best = null;
    for (const plan of plans)
      for (const mul of [0.8, 1, 1.25]) {
        const speed = clamp(plan.speed * mul, 300, 1500), back = speed / 6.1;
        const px = cue.x - plan.ax * back, py = cue.y - plan.ay * back;
        const r = poolSim(s2, px, py);
        let value = plan.rank * 100;
        if (r.done) value += r.winner === me ? 5e3 : -5e3;
        else if (r.place) value -= 300;
        else if (r.turn === me) value += 600 + r.pots.length * 40;
        if (!best || value > best.value) best = { value, ax: plan.ax, ay: plan.ay, back };
      }
    if (!best) {
      const a = Math.random() * tau;
      best = { ax: Math.cos(a), ay: Math.sin(a), back: 120 };
    }
    const err = (Math.random() + Math.random() - 1) * 0.02, ca = Math.cos(err), sa = Math.sin(err);
    const ax = best.ax * ca - best.ay * sa, ay = best.ax * sa + best.ay * ca;
    const px = cue.x - ax * best.back, py = cue.y - ay * best.back;
    pool.event(s2, { type: "down", x: px, y: py });
    s2.botShot = [px, py];
  }
  var sq = (i, j) => "abcdefgh"[i] + (8 - j);
  function position(s2) {
    let g2 = new Chess();
    for (let m of s2.moves) g2.move(m);
    return g2;
  }
  var chess = {
    name: "Chess",
    tip: "Pick a piece and click a highlighted square. On promotion, pick a new piece.",
    init: () => ({ moves: [], turn: 0, board: new Chess().board(), legal: [], msg: "White starts." }),
    event(s2, e) {
      if (e.type !== "down") return;
      let x = Math.floor((e.x - 220) / 70), y = Math.floor((e.y - 20) / 70), g2 = position(s2), to = sq(x, y), piece;
      if (s2.promote) {
        if (e.x < 805 || e.x > 982 || e.y < 170 || e.y >= 410) return;
        piece = "qrbn"[Math.floor((e.y - 170) / 60)];
        to = s2.promote;
      } else if (x < 0 || x > 7 || y < 0 || y > 7) return;
      if (s2.legal.some((m) => m.to === to)) {
        if (!piece && s2.legal.some((m2) => m2.to === to && m2.promotion)) {
          s2.promote = to;
          s2.msg = "Pick a piece on the right.";
          return;
        }
        let m = g2.move({ from: s2.sel, to, promotion: piece });
        s2.last = { from: m.from, to: m.to, piece: m.piece };
        s2.moves.push(m.san);
        s2.turn = 1 - s2.turn;
        s2.board = g2.board();
        s2.sel = s2.promote = null;
        s2.legal = [];
        s2.msg = g2.inCheck() ? "Check!" : m.san;
        beep(400);
        if (g2.isCheckmate()) s2.done = "Checkmate! Winner: " + (s2.turn ? "white" : "black") + ".";
        else if (g2.isDraw()) s2.done = "Draw";
      } else {
        const own = s2.board[y]?.[x];
        if (!own || own.color !== "wb"[s2.turn]) {
          // nothing of yours: let go of the piece
          s2.sel = null;
          s2.legal = [];
          return;
        }
        s2.sel = to;
        s2.legal = g2.moves({ square: to, verbose: true }).map(({ to: to2, promotion }) => ({ to: to2, promotion }));
        s2.msg = s2.legal.length ? {
          p: "Pawn \xB7 1 step forward, takes diagonally",
          n: "Knight \xB7 jumps in an L",
          b: "Bishop \xB7 any distance diagonally",
          r: "Rook \xB7 any distance straight",
          q: "Queen \xB7 any distance, every direction",
          k: "King \xB7 1 step, every direction"
        }[own.type] : "This piece cannot move now";
      }
    },
    draw(s2) {
      box(208, 8, 584, 584, "#85482f", 14, gold, 4);
      s2.board.forEach(
        (row, j) => row.forEach((p, i) => {
          let x = 220 + i * 70, y = 20 + j * 70, k = sq(i, j);
          box(x, y, 70, 70, k === s2.sel ? gold : (i + j) % 2 ? "#407f73" : "#f8deb0");
          if (s2.legal.some((m) => m.to === k))
            dot(x + 35, y + 35, p ? 31 : 10, p ? "" : "#25343b99", "#df8523", 3);
          if (p) {
            let t = "\u265A\u265B\u265C\u265D\u265E\u265F"["kqrbnp".indexOf(p.type)];
            c.font = '54px "Arial Unicode MS","Apple Symbols",serif';
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.strokeStyle = p.color === "w" ? ink : paper;
            c.lineWidth = 3;
            c.strokeText(t, x + 35, y + 39);
            c.fillStyle = p.color === "w" ? "#fffbef" : ink;
            c.fillText(t, x + 35, y + 39);
          }
          if (!i) text(8 - j, 191, y + 35, 20);
          if (j === 7) text("abcdefgh"[i], x + 35, 592, 15);
        })
      );
      text("MOVES", 95, 90, 25, gold, "Bangers");
      s2.moves.slice(-12).forEach((m, j) => text(m, 95, 132 + j * 32, 22));
      if (s2.promote)
        ["Queen", "Rook", "Bishop", "Knight"].forEach((n, j) => {
          box(805, 170 + j * 60, 177, 55, gold, 8);
          text(n, 893, 198 + j * 60, 23, ink);
        });
    },
    score: (s2) => (s2.turn ? "Black" : "White") + "  \xB7  " + (1 + Math.floor(s2.moves.length / 2)) + ". move"
  };
  var clockDarts = {
    ...darts,
    name: "Darts 1 – 20",
    tip: "Hit the numbers 1 to 20 in order. Hold the mouse and release in the green band.",
    init: () => ({ ...darts.init(), points: [1, 1], msg: "Start with 1." }),
    event(s2, e) {
      if (e.type !== "up" || !s2.aim) return darts.event(s2, e);
      let [x, y] = impact(s2), d = dist(x - 500, y - 300), val = dartAt(x, y);
      let n = d < 23 || d > 242 ? 0 : val / (d > 229 ? 2 : d >= 140 && d <= 153 ? 3 : 1);
      s2.aim = s2.sight = null;
      if (s2.next) {
        s2.marks = [];
        s2.next = false;
      }
      let t = s2.turn;
      s2.marks.push([x, y, n, t]);
      if (n === s2.points[t]) {
        beep(690);
        s2.msg = "Hit!  " + n;
        if (n === 20) {
          s2.done = "Player " + (t + 1) + " hit all 20!";
          return;
        }
        s2.points[t]++;
      } else {
        beep(135);
        s2.msg = y === 650 ? "Throw too weak. Hold the mouse longer." : n ? "Hit " + n : "Outside the segment";
      }
      if (s2.marks.length === 3) {
        s2.next = true;
        s2.turn = 1 - t;
      }
    },
    score: (s2) => "Player " + (s2.turn + 1) + "  \xB7  Target " + s2.points[s2.turn]
  };
  function computer(s2, id3) {
    if (id3 === "pool") return poolBot(s2);
    if (id3 === "chess") {
      let g2 = position(s2), weights = { p: 1, b: 3, n: 3, r: 5, q: 9, k: 0 };
      let options = g2.moves({ verbose: true });
      let ranked = options.map((m2) => {
        g2.move(m2.san);
        let loss = Math.max(0, ...g2.moves({ verbose: true }).map((r) => weights[r.captured] || 0));
        g2.undo();
        let value = (weights[m2.captured] || 0) - 0.7 * loss + (m2.san.includes("#") ? 500 : m2.san.includes("+") ? 0.55 : 0) + (/^[cdef][45]$/.test(m2.to) ? 0.3 : 0) + Math.random() * 0.3;
        return { m: m2, value };
      }).sort((a, b) => b.value - a.value);
      if (!ranked.length) return;
      let m = ranked[0].m;
      s2.sel = s2.promote = null;
      s2.legal = [];
      for (let k of [m.from, m.to])
        chess.event(s2, { type: "down", x: 255 + (k.charCodeAt(0) - 97) * 70, y: 55 + (8 - Number(k[1])) * 70 });
      if (s2.promote) chess.event(s2, { type: "down", x: 846, y: 184 });
    } else {
      let around = id3 === "clock", left = s2.points[1], n = around ? left : left <= 20 ? left : 20;
      let angle = nums.indexOf(n) * tau / 20 + (Math.random() - 0.5) * 0.51, r = left > 50 && !around ? 146 + (Math.random() - 0.5) * 48 : 99;
      let x = 500 + r * Math.sin(angle), y = 300 - r * Math.cos(angle);
      for (let type of ["down", "up"]) (around ? clockDarts : darts).event(s2, { type, x, y });
    }
  }
  var tour = [20, 6, 3, 11, 18, 15, 16, 12, 0];
  var goalName = (n) => n || "bullseye";
  function highlightTarget(s2) {
    if (s2.done) return;
    const n = tour[s2.round];
    if (!n) {
      dot(500, 300, 24, "#ffd84748", gold, 4);
      return;
    }
    const a = nums.indexOf(n) * tau / 20 - tau / 4;
    c.beginPath();
    c.arc(500, 300, 242, a - tau / 40, a + tau / 40);
    c.arc(500, 300, 24, a + tau / 40, a - tau / 40, true);
    c.closePath();
    c.fillStyle = "#ffcb223f";
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = gold;
    c.stroke();
  }
  var bounty = {
    ...darts,
    name: "Nine Targets",
    tip: "Hit the gold target. A hit gives 10 points, the narrower rings 20 or 30. A streak multiplies points up to 3×.",
    init: () => ({ ...darts.init(), bounty: true, round: 0, total: 0, combo: 0, hits: 0, msg: "Aim at 20. The last throw goes to the bullseye." }),
    event(s2, e) {
      if (s2.done) return;
      if (e.type !== "up" || !s2.aim) return darts.event(s2, e);
      const [x, y] = impact(s2), r = dist(x - 500, y - 300), value = dartAt(x, y);
      const factor = r > 229 ? 2 : r >= 140 && r <= 153 ? 3 : 1;
      const goal = tour[s2.round];
      const hit = goal ? r >= 23 && value === goal * factor : r < 23;
      s2.aim = s2.sight = null;
      s2.round++;
      s2.combo = hit ? Math.min(s2.combo + 1, 3) : 0;
      if (hit) s2.hits++;
      const add = s2.combo * (goal ? 10 * factor : value);
      s2.total += add;
      s2.marks = [[x, y, add, 0]];
      beep(hit ? 470 + 105 * s2.combo : 134, 0.13);
      const feedback = hit ? "+" + add + " pts · streak ×" + s2.combo : y === 650 ? "Weak throw" : value ? "Off target " + goalName(goal) : "Missed the board";
      s2.msg = feedback;
      if (s2.round === tour.length) {
        const best2 = record("tour9." + (s2.easy ? "easy" : "hard"), s2.total);
        s2.done = s2.hits + "/9 hits · " + s2.total + " pts · best " + best2;
      }
    },
    score: (s2) => s2.done ? s2.total + " pts" : "Throw " + (s2.round + 1) + "/9 \xB7 Target " + goalName(tour[s2.round]) + " \xB7 " + s2.total + " pts"
  };
  var drills = [
    [1, 500, 165, 0, 205],
    [5, 780, 425, 0.1, 208],
    [0, 235, 156, -0.19, 213],
    [4, 500, 361, 0.29, 220],
    [2, 711, 195, 0.39, 235],
    [3, 317, 375, -0.51, 240]
  ];
  function resetTrick(s2) {
    const [index, x, y, cut, length] = drills[s2.round];
    const [px, py] = pockets[index];
    const a = Math.atan2(py - y, px - x);
    s2.pocket = index;
    s2.sunkAt = -1;
    s2.balls = rack();
    for (const b of s2.balls) {
      b.gone = b.n !== 0 && b.n !== s2.round + 1;
      if (!b.n) {
        b.x = x - 26 * Math.cos(a) - length * Math.cos(a + cut);
        b.y = y - 26 * Math.sin(a) - length * Math.sin(a + cut);
      } else if (!b.gone) Object.assign(b, { x, y });
    }
  }
  function markPocket(s2) {
    const [x, y] = pockets[s2.pocket];
    dot(x, y, 34, "#ffd84132", gold, 6);
    const dx = x === 500 ? 0 : x < 500 ? 1 : -1, dy = y < 291 ? 1 : -1;
    const ax = x + dx * 44, ay = y + dy * 44;
    for (const sign of [-1, 1]) line(ax, ay, ax + dx * 14 + dy * sign * 12, ay + dy * 14 - dx * sign * 12, gold, 5);
  }
  function settleTrick(s2) {
    s2.roll = false;
    const success = !s2.white && s2.sunkAt === s2.pocket;
    const gain = success ? s2.retry ? 1 : 2 : 0;
    s2.total += gain;
    s2.msg = s2.white ? "Foul · cue ball in the pocket" : success ? "Perfect shot! +" + gain + " \u2605" : s2.sunkAt >= 0 ? "Wrong pocket" : s2.first == null ? "Cue ball missed" : "Ball stayed on the table";
    if (success || s2.retry) {
      s2.retry = false;
      if (++s2.round === drills.length) {
        const best2 = record("trick6", s2.total);
        s2.done = s2.total + "/12 ★ · best " + best2;
        return;
      }
    } else {
      s2.retry = true;
      s2.msg += " · one more try";
    }
    s2.delay = 0.77;
  }
  var trickShots = {
    ...pool,
    name: "Six Pockets",
    tip: "Drag back from the cue ball. Hit the gold pocket on the first try for 2 ★, on the second for 1 ★.",
    init() {
      const s2 = { ...pool.init(), trick: true, total: 0, round: 0, retry: false, msg: "Start straight into the top middle pocket." };
      resetTrick(s2);
      return s2;
    },
    event(s2, e) {
      if (!s2.delay && !s2.done) pool.event(s2, e);
    },
    tick(s2, dt) {
      if (s2.done) return;
      if (s2.delay) {
        s2.delay = Math.max(0, s2.delay - dt);
        if (!s2.delay) resetTrick(s2);
      } else pool.tick(s2, dt);
    },
    score: (s2) => "Pocket " + Math.min(6, s2.round + 1) + "/6 · Try " + (s2.retry ? 2 : 1) + "/2 \xB7 " + s2.total + " \u2605"
  };

  // live.js
  var bridge = parent;
  var tex = document.createElement("canvas");
  var g = tex.getContext("2d", { willReadFrequently: true });
  var id;
  var seat;
  var looks;
  var last = "";
  var time = 0;
  var crops = {
    chess: [220, 20, 560, 560],
    pool: [50, 41, 900, 500],
    football: [50, 41, 900, 500],
    hockey: [50, 41, 900, 500],
    darts: [207, 7, 586, 586],
    clock: [207, 7, 586, 586],
    pin: [245, 0, 520, 600],
    claw: [66, 15, 868, 566],
    wheel: [195, 0, 630, 600],
    rush: [202, 0, 596, 600],
    drill: [57, 0, 886, 600]
  };
  function startStage(key2, player, dyes) {
    id = key2;
    seat = player;
    looks = dyes;
    last = "";
    time = 0;
    bridge.spurPixels = null;
    bridge.spurProjection = "";
    if (id === "music") publish({});
  }
  function pressTrack(index) {
    if (id === "music") publish({ track: index, press: performance.now() });
  }
  function stopStage() {
    id = "";
    bridge.spurState = "";
    bridge.spurPixels = null;
  }
  function publish(s2) {
    bridge.spurState = JSON.stringify(
      { id, seat, looks, s: s2, keys: [...keys] },
      (name, value) => typeof value === "number" ? Math.round(value * 1e4) / 1e4 : value
    );
  }
  function pointer(event, s2) {
    if (id === "chess" && s2.promote) return [-1, -1];
    const input = bridge.spurProjection;
    if (!input) return [-1, -1];
    const [x0, y0, xx, xy, yx, yy, markers, wx = 1, wy = 1] = JSON.parse(input);
    const a = event.clientX / innerWidth - x0, b = event.clientY / innerHeight - y0;
    const det = xx * yy - xy * yx;
    if (Math.abs(det) < 1e-5) return [-1, -1];
    let u = (a * yy - b * yx) / det, v = (b * xx - a * xy) / det;
    const divisor = 1 + u * (1 / wx - 1) + v * (1 / wy - 1);
    u /= wx * divisor;
    v /= wy * divisor;
    if (id === "chess" && markers) {
      // A tall piece stands in front of the squares behind it: a click on a piece you can take counts first, then a
      // square you can go to, then the nearest piece.
      const name = (p, q) => "abcdefgh"[Math.floor(p * 8)] + (8 - Math.floor(q * 8));
      const goals = (s2.legal || []).map((m) => m.to);
      let best = 1, hit = null;
      for (const k of markers) {
        let off = Math.hypot((a - k[0]) / Math.hypot(xx, xy), (b - k[1]) / Math.hypot(yx, yy)) / 0.062;
        if (off < 1 && goals.includes(name(k[2], k[3]))) off -= 1;
        if (off < best) {
          best = off;
          hit = k;
        }
      }
      if (hit && (best < 0 || !(u >= 0 && u < 1 && v >= 0 && v < 1 && goals.includes(name(u, v))))) {
        u = hit[2];
        v = hit[3];
      }
    }
    let [x, y, w, h] = crops[id] || [0, 0, 1e3, 600];
    return [x + u * w, y + v * h];
  }
  function shade(x, y, r, center, edge) {
    const falloff = c.createRadialGradient(x, y, 0, x, y, r);
    falloff.addColorStop(0, center);
    falloff.addColorStop(1, edge);
    return falloff;
  }
  var fieldCache;
  function surface(s2, game3) {
    if (id === "chess") {
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 8; j++) {
          let x = 220 + 70 * i, y = 20 + 70 * j, k = "abcdefgh"[i] + (8 - j);
          const dark = (i + j) % 2;
          const moved = s2.last?.from === k || s2.last?.to === k;
          box(
            x,
            y,
            71,
            71,
            s2.sel === k ? gold : moved ? dark ? "#a48b43" : "#f6d073" : dark ? "#205648" : "#f8d59e"
          );
          for (let l = 0; l < 9; l++) {
            const dy = (l * 17 + i * 11 + j * 19) % 65;
            line(x + 3, y + dy + 2, x + 66, y + dy + 3, "#542a1112", 1 + l % 3);
          }
          box(x + 1, y + 1, 68, 68, "", 1, "#371d1226", 2);
          if (s2.board[j][i]) dot(x + 35, y + 37, 34, shade(x + 35, y + 37, 34, "#1c1027aa", "#1c102700"));
          if (moved || s2.sel === k) box(x + 2, y + 2, 66, 66, "", 3, s2.sel === k ? paper : gold, 4);
          if (s2.legal.some((m) => m.to === k)) dot(x + 35, y + 35, s2.board[j][i] ? 30 : 11, mint, "#d26524", 4);
        }
    } else if (id === "pool") {
      box(49, 40, 902, 502, shade(500, 291, 527, "#148b67", "#064c40"));
      box(54, 45, 892, 492, "", 14, "#022c2844", 10);
      line(264, 55, 264, 527, "#ffffff40", 2);
      dot(264, 291, 4, "#fff5ceaa");
      dot(737, 291, 4, "#fff5ceaa");
      for (let x of [50, 500, 950])
        for (let y of [41, 541]) {
          dot(x, y, 31, "#af7941");
          dot(x, y, 28, shade(x, y, 29, "#080c19", "#1c1720"), "#291928", 3);
        }
      if (s2.trick) markPocket(s2);
      for (const b of s2.balls)
        if (!b.gone) {
          dot(b.x + 3, b.y + 5, 18, shade(b.x + 3, b.y + 5, 18, "#071522ed", "#07152200"));
        }
      drawGuide(s2);
      if (s2.place && !(s2.ai && s2.turn === 1)) text("CLICK THE TABLE TO PLACE THE CUE BALL", 500, 291, 34, "#fffae5aa", "Bangers");
    } else if (id === "football" || id === "hockey") {
      const ice = id === "hockey", edge = ice ? "#2a79ac" : paper;
      if (fieldCache?.id === id) c.drawImage(fieldCache, 50, 41);
      else {
        box(48, 40, 904, 504, ice ? shade(500, 291, 530, "#f3ffff", "#8ed8eb") : "#1b754e");
        if (ice) {
          for (let x = 58; x < 950; x += 14) for (let y = 46; y < 540; y += 14) dot(x, y, 1.4, "#13456855");
          for (const x of [255, 745]) {
            line(x, 41, x, 541, "#3069b180", 6);
            for (const y of [159, 423]) {
              dot(x, y, 53, "", "#ed585488", 4);
              dot(x, y, 8, "#ed5854");
            }
          }
          dot(500, 291, 18, "#2a79ac");
        } else {
          for (let x = 50; x < 950; x += 180) box(x, 41, 90, 500, "#aeffb31c");
          box(61, 52, 878, 478, "", 4, "#fff1ccbb", 4);
          dot(500, 291, 7, paper);
        }
        line(500, 40, 500, 541, edge, 5);
        dot(500, 291, 80, "", edge, 4);
        for (let i = 0; i < 2; i++) {
          box(i ? 929 : 46, 213, 25, 156, ink, 4, i ? gold : mint, 4);
          box(i ? 816 : 50, 173, 134, 236, "", edge, 4);
        }
        fieldCache = document.createElement("canvas");
        fieldCache.width = 900;
        fieldCache.height = 500;
        fieldCache.id = id;
        fieldCache.getContext("2d").drawImage(board, 50, 41, 900, 500, 0, 0, 900, 500);
      }
      const puck = s2.b;
      if (ice)
        for (const striker of s2.p)
          dot(
            striker.x + 3,
            striker.y + 7,
            53,
            shade(striker.x + 3, striker.y + 7, 53, "#07396eaa", "#07396e00")
          );
      const length = Math.hypot(puck.vx, puck.vy);
      if (length > 160) {
        c.save();
        c.translate(puck.x, puck.y);
        c.rotate(Math.atan2(puck.vy, puck.vx));
        let width = Math.min(100, length * 0.12);
        const trail = c.createLinearGradient(-width, 0, 0, 0);
        trail.addColorStop(0, "#ffffff00");
        trail.addColorStop(1, ice ? "#21a0cc9e" : "#fffea2af");
        line(-width, 0, 0, 0, trail, ice ? 21 : 13);
        c.restore();
      }
      dot(puck.x + 2, puck.y + 5, 24, shade(puck.x + 2, puck.y + 5, 24, "#0e122cce", "#0e122c00"));
    } else {
      game3.draw(s2);
      if (id === "rush" || id === "drill") {
        const [x, y, w, h] = crops[id];
        box(x + 3, y + 3, w - 6, h - 6, "", 17, ink, 11);
        box(x + 8, y + 8, w - 16, h - 16, "", 12, gold, 4);
      }
    }
  }
  function renderStage(s2, game3, now) {
    if (!id) return true;
    if (id === "music") return true;
    publish(s2);
    const crop = crops[id];
    if (!crop) {
      if (game3) game3.draw(s2);
      return true;
    }
    // The game paints the table itself from spurState (game/spur_show.gd): no slow pixel copy out of the browser.
    if (bridge.spurNative) return true;
    const signature = id === "chess" ? [s2.moves.length, s2.sel].join("/") : id === "pool" ? s2.roll ? null : JSON.stringify([s2.pull, s2.balls.map((b) => [b.x, b.y, b.gone])]) : null;
    if (signature !== null && last === signature || bridge.spurPixels || now - time < 30) return true;
    last = signature;
    time = now;
    surface(s2, game3);
    const [x, y, w, h] = crop;
    const W = id === "chess" ? 768 : ["pin", "rush"].includes(id) ? 512 : 576, H = Math.round(W * h / w);
    if (tex.width !== W || tex.height !== H) {
      tex.width = W;
      tex.height = H;
    }
    g.clearRect(0, 0, W, H);
    g.drawImage(board, x, y, w, h, 0, 0, W, H);
    bridge.spurW = W;
    bridge.spurH = H;
    bridge.spurPixels = new Uint8Array(g.getImageData(0, 0, W, H).data.buffer);
    return true;
  }
  function wheelFace() {
    const values = [10, 20, 5, 50, 15, 0, 40, 5, 80, 10, 20, 100];
    for (let j = 0; j < 12; j++) {
      c.save();
      c.translate(500, 300);
      c.rotate(j * tau / 12);
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, 273, -tau / 24, tau / 24);
      c.closePath();
      const segment2 = c.createLinearGradient(44, 0, 275, 0);
      segment2.addColorStop(0, ["#278575", "#bd4759", "#d77c39", "#4061ae"][j % 4]);
      segment2.addColorStop(0.8, [mint, red, gold, "#70a6ed"][j % 4]);
      segment2.addColorStop(1, paper);
      c.fillStyle = segment2;
      c.fill();
      c.strokeStyle = ink;
      c.lineWidth = 5;
      c.stroke();
      dot(254, 0, 7, paper, ink, 2);
      text(values[j], 209, 1, 39, ink, "Bangers");
      c.restore();
    }
    dot(500, 300, 278, "", gold, 12);
    dot(500, 300, 50, ink, paper, 4);
    text("\u2605", 500, 300, 46, gold, "serif");
  }

  // rink.js
  function rink(s2, seat3) {
    const sign = seat3 ? -1 : 1, colors2 = [mint, gold], bases = ["#008890", "#ed6c20"];
    function project(x, y, h = 0) {
      const u = (x - 47) / 906, scale = 1.58 / (1 + 1.12 * u);
      return [500 + (y - 291) * scale, 544 - 486 * 2.12 * u / (1 + 1.12 * u) - h * scale, scale];
    }
    function path(points, fill, stroke, width = 2) {
      c.beginPath();
      points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
      c.closePath();
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = width;
        c.stroke();
      }
    }
    function slab(a, b, l, r, h, color, edge) {
      path(
        [
          [a, l],
          [b, l],
          [b, r],
          [a, r]
        ].map(([x, y]) => project(x, y, h)),
        color,
        edge,
        3
      );
    }
    function ring(x, y, r, color, w) {
      path(
        Array.from(
          { length: 64 },
          (_, i) => project(x + Math.cos(i * tau / 64) * r, y + Math.sin(i * tau / 64) * r)
        ),
        null,
        color,
        w
      );
    }
    c.save();
    c.lineJoin = "round";
    slab(24, 991, 10, 572, -12, "#130f26", ink);
    slab(23, 986, 11, 571, 0, "#2d4566", ink);
    slab(29, 978, 17, 565, 0, "#152c47", "#779cbb");
    let ice = c.createLinearGradient(0, 55, 0, 550);
    ice.addColorStop(0, "#8bd2ea");
    ice.addColorStop(0.43, "#e5ffff");
    ice.addColorStop(1, "#b3e7ed");
    slab(47, 953, 37, 545, 0, ice, "#387794");
    for (let x = 62; x < 950; x += 20)
      for (let y = 51; y < 545; y += 20) {
        const [a, b, z] = project(x, y);
        dot(a, b, z * 0.98, "#31769a44");
      }
    slab(496, 504, 37, 545, 0, "#ee6574");
    ring(500, 291, 85, "#398bad", 3);
    for (let i = 0; i < 2; i++) {
      const t = i ^ seat3, x = i ? 953 : 47;
      slab(i ? 686 : 306, i ? 694 : 314, 37, 545, 0, "#4289b5");
      for (let y of [136, 446]) {
        ring(i ? 782 : 218, y, 42, "#e66c77", 2);
        ring(i ? 782 : 218, y, 5, "#e66c77", 4);
      }
      slab(i ? 839 : 47, i ? 953 : 161, 187, 395, 0, "#368cba44", "#388bb1");
      slab(x, i ? 977 : 29, 213, 369, 0, ink, colors2[t]);
      for (let y of [23, 553]) slab(x, 500, y, y + 6, 0, colors2[t]);
      const label = i ? "OPPONENT" : "YOU";
      text(s2.ai || s2.online ? label : "PLAYER " + (t + 1), 500, i ? 22 : 580, 24, colors2[t], "Bangers");
    }
    const pieces = [...s2.p, s2.b].map(({ x, y }, i) => ({
      x: 500 + sign * (x - 500),
      y: 291 + sign * (y - 291),
      i
    }));
    for (let { x, y, i } of pieces.sort((a, b) => b.x - a.x)) {
      let oval = function(r, h, col, edge) {
        c.beginPath();
        c.ellipse(0, -h, r, 0.68 * r, 0, 0, tau);
        c.fillStyle = col;
        c.fill();
        if (edge) {
          c.strokeStyle = edge;
          c.lineWidth = 1.8;
          c.stroke();
        }
      };
      const [a, b, z] = project(x, y);
      c.save();
      c.translate(a, b);
      c.scale(z, z);
      oval(i === 2 ? 16 : 36, -3, "#162a4855");
      if (i === 2) {
        oval(14, 0, ink);
        oval(14, 5, "#39304b", ink);
        oval(9, 5, ink, "#fc5c61");
      } else {
        oval(35, 0, ink);
        oval(34, 4, bases[i]);
        oval(34, 9, colors2[i], ink);
        oval(25, 9, bases[i]);
        oval(16, 11, ink);
        oval(14, 14, bases[i]);
        oval(15, 23, colors2[i], ink);
        oval(10, 24, bases[i]);
        line(-6, -27, 1, -29, paper, 2);
      }
      c.restore();
    }
    if (s2.delay > 0) text("GET READY!", 500, 153, 29, ink, "Bangers");
    c.restore();
  }

  // sports.js
  var vs = [mint, gold];
  // Same rules as native/games/table_game.gd (29.12.2026), read the notes there: at a friend's table both computers
  // play, the ball belongs to the one who can touch it next (s.own), nobody waits for the net.
  var ROWS = [100, 213, 435, 674], REACH = 50, SWING = 0.32, HITS = 0.12;
  function serve(s2, k) {
    s2.b = { x: 500, y: 291, vx: k * 215, vy: 130 * (Math.random() > 0.5 ? 1 : -1) };
    s2.delay = 1.05;
    s2.stuck = s2.held = s2.free = 0;
    s2.by = -1;
  }
  var side = (x) => ({ x, y: 291, vx: 0, vy: 0, hx: 0, hy: 0, k: 0, again: false, mouse: null });
  var limit = (o, a, b, top) => {
    const v = dist(o[a], o[b]);
    if (v > top) {
      o[a] *= top / v;
      o[b] *= top / v;
    }
  };
  function kick(p) {
    if (p.k > 0) p.again = true;
    else {
      p.k = SWING;
      p.hit = false;
    }
  }
  function checkEnd(s2) {
    for (let i = 0; i < 2; i++) if (s2.score[i] >= 7) s2.done = "Player " + (i + 1) + " wins!";
  }
  function game(soccer) {
    return {
      name: soccer ? "Table Football" : "Air Hockey",
      live: true,
      tip: soccer ? "Mouse moves the rows, click to kick · move while you kick to aim · or W/S and F · arrows ↑/↓ and Enter." : "Move the mouse, your mallet follows it · or WASD (bottom), arrows (top). First to 7 goals wins.",
      soccer,
      table: true,
      init() {
        let s2 = {
          score: [0, 0], p: [side(210), side(790)], msg: "First to 7 goals wins.",
          own: 0, ep: 0, me: -1, n: 0, got: -1, err: [0, 0]
        };
        serve(s2, 1);
        return s2;
      },
      event(s2, e) {
        const me = s2.p[e.seat];
        if (!me) return;
        if (e.type === "key") {
          if (!e.down) return;
          if (["KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code)) me.mouse = null;
          if (soccer && (e.code === "KeyF" || e.code === "Space")) kick(me);
          return;
        }
        // Mouse: the rods (or the mallet) follow the pointer, a click kicks (one during the last kick comes right after it).
        if (e.type === "move") me.mouse = [e.x, e.y];
        if (e.type === "down" && soccer) kick(me);
      },
      limits: (i) => [i ? 537 : 87, soccer ? 207 : 78, i ? 913 : 463, soccer ? 375 : 504],
      bot(s2, p, dt) {
        const b = s2.b;
        let tx = b.x > 480 ? clamp(b.x + 24, 570, 890) : 812, ty = b.y + clamp(b.vy * 0.08, -35, 35);
        if (!soccer && b.x > 480) {
          // Get behind the puck (goal side), then strike through it towards the far goal: no pinning it in a corner.
          const gx = 65 - b.x, gy = 291 - b.y, gl = dist(gx, gy) || 1, ux = gx / gl, uy = gy / gl;
          p.strike = Math.max(0, (p.strike || 0) - dt);
          if (!p.strike && dist(p.x - (b.x - ux * 58), p.y - (b.y - uy * 58)) < 26) p.strike = 0.3;
          const reach = p.strike ? 45 : -58;
          tx = clamp(b.x + ux * reach, 537, 913);
          ty = b.y + uy * reach;
          if (b.x > 870 && Math.abs(b.y - 291) > 160) {
            // Puck in a corner: back off so it can roll out instead of pinning it against the boards.
            tx = 780;
            ty = 291;
          }
        }
        if (soccer) {
          tx = p.x;
          // A human-like keeper: reacts late, misjudges a little, not every touch is a kick.
          p.err = (p.errT = (p.errT || 0) - dt) > 0 ? p.err : (p.errT = 0.6 + Math.random() * 0.5, (Math.random() - 0.5) * 70);
          const want = clamp(b.y + p.err + Math.round((291 - b.y) / 148) * 148, 211, 371);
          p.aimY = (p.aimY ?? p.y) + (want - (p.aimY ?? p.y)) * Math.min(1, dt * 3.2);
          ty = p.aimY;
          if (p.k <= 0 && Math.random() < 0.6 * dt * 8 && ROWS.some((z) => Math.abs(1e3 - z - b.x) < REACH)) kick(p);
        }
        return [clamp((tx - p.x) / 20, -1, 1), clamp((ty - p.y) / 19, -1, 1)];
      },
      tick(s2, dt, players2) {
        const b = s2.b;
        s2.delay = Math.max(0, s2.delay - dt);
        s2.p.forEach((p, i) => {
          const [x0, y0, x1, y1] = this.limits(i), bot = s2.ai && i === 1, far = s2.online && i !== s2.me;
          const ox = p.x, oy = p.y;
          let nx = ox, ny = oy;
          p.k = Math.max(0, p.k - dt);
          if (!p.k && p.again) {
            p.again = false;
            kick(p);
          }
          if (far) {
            if (p.to) {
              p.age += dt;
              const go = Math.min(p.age, 0.06), near = 1 - Math.exp(-dt * 40);
              nx += (p.to[0] + p.to[2] * go - ox) * near;
              ny += (p.to[1] + p.to[3] * go - oy) * near;
            }
          } else if (p.mouse && !bot) {
            const dx = clamp(p.mouse[0], x0, x1) - ox, dy = clamp(p.mouse[1], y0, y1) - oy, d = dist(dx, dy), mv = Math.min(d, 12e3 * dt);
            if (d > 0.01) {
              nx += dx / d * mv;
              ny += dy / d * mv;
            }
          } else {
            const k = players2[i];
            let y = axis("KeyW", "KeyS", k), x = axis("KeyA", "KeyD", k), speed = 485;
            if (!soccer) {
              const sign = s2.online && i ? -1 : 1;
              [x, y] = [-sign * y, sign * x];
            }
            if (bot) {
              [x, y] = this.bot(s2, p, dt);
              speed = soccer ? 230 : p.strike ? 820 : 540;
            }
            const d = Math.max(1, dist(x, y));
            nx += dt * x * speed / d;
            ny += dt * y * speed / d;
          }
          if (!soccer) p.x = clamp(nx, x0, x1);
          p.y = clamp(ny, y0, y1);
          p.vx = (p.x - ox) / dt;
          p.vy = (p.y - oy) / dt;
          p.ox = ox;
          p.oy = oy;
          // The mouse comes once per picture, the rules run more often: a hit counts the speed of the last moments.
          const ease = Math.min(1, dt / 0.022);
          p.hx += (p.vx - p.hx) * ease;
          p.hy += (p.vy - p.hy) * ease;
        });
        if (s2.delay) return;
        if (s2.online && s2.own !== s2.me) return this.flyOn(s2, dt);
        if (soccer) this.ball(s2, b, dt);
        else this.puck(s2, b, dt);
        if (s2.online && !s2.done && this.next(s2.b) !== s2.me) {
          s2.own = 1 - s2.me;
          s2.ep++;
        }
      },
      next(b) {
        if (!soccer) return b.x !== 500 ? +(b.x > 500) : +(b.vx > 0);
        for (let i = 0; i < 2; i++) for (const z of ROWS) if (Math.abs(b.x - (i ? 1e3 - z : z)) < REACH + 2) return i;
        let best = Infinity, who = +(b.vx > 0);
        for (let i = 0; i < 2; i++)
          for (const z of ROWS) {
            const way = ((i ? 1e3 - z : z) - b.x) * Math.sign(b.vx);
            if (way > 0 && way < best) {
              best = way;
              who = i;
            }
          }
        return who;
      },
      walls(s2, b, dt) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < 54 || b.y > 528) {
          b.vy *= soccer ? -0.8 : -0.94;
          b.y = clamp(b.y, 54, 528);
          knock(soccer ? 700 : 1600, 0.05, 0.25, 2);
        }
        if (b.x < 65 || b.x > 935) {
          if (b.y > 213 && b.y < 369) {
            const i = +(b.x < 500);
            s2.score[i]++;
            beep(740, 0.24);
            checkEnd(s2);
            serve(s2, i ? -1 : 1);
            return true;
          }
          b.vx *= soccer ? -0.8 : -1;
          b.x = clamp(b.x, 65, 935);
        }
        return false;
      },
      puck(s2, b, dt) {
        // as in real air hockey: nobody may keep the puck in the own half for long
        const half = +(b.x > 500);
        s2.held = half === (s2.half ?? half) ? s2.held + dt : 0;
        s2.half = half;
        if (s2.held > 8) return serve(s2, half ? 1 : -1);
        for (let j = 0; j < 3; j++) {
          if (this.walls(s2, b, dt / 3)) return;
          for (const p of s2.p) {
            const part = (j + 1) / 3, mx = p.ox + (p.x - p.ox) * part, my = p.oy + (p.y - p.oy) * part;
            const dx = b.x - mx, dy = b.y - my, r = dist(dx, dy) || 1;
            if (r < 56) {
              const v = Math.max(0, (p.hx * dx + p.hy * dy) / r);
              if (bounce(b, mx, my, 56, v * 1.15, 0.96)) knock(2300, 0.045, 0.2 + v / 1500, 3);
            }
          }
          limit(b, "vx", "vy", 1450);
          // a mallet cannot press the puck into the boards
          b.y = clamp(b.y, 54, 528);
          if (b.y <= 213 || b.y >= 369) b.x = clamp(b.x, 65, 935);
        }
        s2.stuck = Math.abs(b.vx) < 78 ? s2.stuck + dt : 0;
        if (s2.stuck > 1.8) {
          b.vx = (b.x > 500 ? -1 : 1) * 340;
          b.vy = (291 - b.y) * 1.6 + (Math.random() - 0.5) * 140;
          s2.stuck = 0;
        }
      },
      // Table football: the ball rolls out slowly, a man stops it and keeps it at the feet, a click shoots it.
      ball(s2, b, dt) {
        s2.free = Math.max(0, s2.free - dt);
        const slow = Math.exp(-dt * 0.35);
        b.vx *= slow;
        b.vy *= slow;
        for (let j = 0; j < 3; j++) {
          if (this.walls(s2, b, dt / 3)) return;
          for (let i = 0; i < 2; i++) if (!s2.online || i === s2.me) this.men(s2, b, i, (j + 1) / 3);
          limit(b, "vx", "vy", 1150);
        }
        if (!this.dribble(s2, b, dt)) {
          s2.held = 0;
          if (Math.abs(b.vx) < 110) {
            const to = b.vx > 0 ? 110 : -110;
            b.vx += clamp(to - b.vx, -dt * 260, dt * 260);
          }
        }
        s2.stuck = Math.abs(b.vx) < 78 && !s2.held ? s2.stuck + dt : 0;
        if (s2.stuck > 1.8 || s2.held > 5) {
          b.vx = (b.x > 500 ? -1 : 1) * 340;
          b.vy = (291 - b.y) * 1.2 + (Math.random() - 0.5) * 140;
          s2.stuck = s2.held = 0;
          s2.free = 0.6;
        }
      },
      dribble(s2, b, dt) {
        if (s2.free > 0 || dist(b.vx, b.vy) > 210 + Math.abs(s2.p[+(b.x > 500)].hy)) return false;
        let at = null;
        s2.p.forEach((p, i) => {
          if (s2.online && i !== s2.me) return;
          figures(p, i, (x, y) => {
            const d = (b.x - x) * (i ? -1 : 1);
            if (!at && d >= 0 && d <= REACH && Math.abs(b.y - y) < 36) at = [i, x, y];
          });
        });
        if (!at) return false;
        s2.held += dt;
        const pull = 1 - Math.exp(-dt * 14);
        b.vx += ((at[1] + (at[0] ? -34 : 34) - b.x) * 9 - b.vx) * pull;
        b.vy += (s2.p[at[0]].hy + (at[2] - b.y) * 5 - b.vy) * pull;
        return true;
      },
      men(s2, b, i, part) {
        const p = s2.p[i], bot = s2.ai && i === 1, dir = i ? -1 : 1, swing = p.k > HITS && !p.hit;
        if (s2.by === i && b.vx * dir > 250) return;     // my own shot: the rows in front lift their feet
        let over = false;
        figures({ y: p.oy + (p.y - p.oy) * part }, i, (x, y) => {
          if (over || Math.abs(b.x - x) > 60) return;
          const d = (b.x - x) * dir;
          if (swing && Math.abs(b.y - y) < 36 && d > 0 && d < REACH) {
            b.vx = dir * (bot ? 680 : 980);
            b.vy = bot ? clamp((291 - b.y) * 1.3 + (Math.random() - 0.5) * 140, -300, 300) : clamp((b.y - y) * 6 + p.hy * 0.5, -430, 430);
            b.x = x + dir * Math.max(32, d);
            p.hit = true;
            s2.by = i;
            s2.free = 0.25;
            knock(1400, 0.06, 0.45, 2);
            over = true;
            return;
          }
          const fast = dist(b.vx, b.vy);
          if (bounce(b, x, y, 31, 0, 0.1)) {
            s2.by = -1;
            b.vy += p.hy * 0.3;
            if (fast > 160) knock(1100, 0.04, 0.25, 2);
          }
        });
      },
      // The ball is the friend's: it flies on alone, the last mistake melts away.
      flyOn(s2, dt) {
        const b = s2.b, k = 1 - Math.exp(-dt * 11), fix = [s2.err[0] * k, s2.err[1] * k];
        limit(fix, 0, 1, 1300 * dt);
        b.x += b.vx * dt - fix[0];
        b.y += b.vy * dt - fix[1];
        s2.err = [s2.err[0] - fix[0], s2.err[1] - fix[1]];
        if (b.y < 54 || b.y > 528) {
          b.vy *= soccer ? -0.8 : -0.94;
          b.y = clamp(b.y, 54, 528);
        }
        if (b.x < 65 || b.x > 935) {
          b.x = clamp(b.x, 65, 935);
          if (b.y <= 213 || b.y >= 369) b.vx *= soccer ? -0.8 : -1;
        }
      },
      packet(s2) {
        const p = s2.p[s2.me], b = s2.b;
        s2.n++;
        return [s2.n, s2.ep, s2.own, p.x, p.y, p.hx, p.hy, p.k, b.x, b.y, b.vx, b.vy, s2.delay, s2.score[0], s2.score[1], s2.by].map((v) => Math.round(v * 100) / 100);
      },
      take(s2, m) {
        if (!Array.isArray(m) || m.length !== 16 || !m.every((v) => Number.isFinite(v) && Math.abs(v) <= 1e7) || m[0] <= s2.got) return;
        s2.got = m[0];
        const p = s2.p[1 - s2.me], [x0, y0, x1, y1] = this.limits(1 - s2.me);
        p.to = [clamp(m[3], Math.min(x0, p.x), Math.max(x1, p.x)), clamp(m[4], y0, y1), clamp(m[5], -3e3, 3e3), clamp(m[6], -3e3, 3e3)];
        p.age = 0;
        if (m[7] > p.k + 0.08) p.k = Math.min(m[7], SWING);
        if (m[1] < s2.ep || m[1] === s2.ep && s2.own === s2.me) return;     // about a ball that is mine by now
        const fresh = m[13] + m[14] !== s2.score[0] + s2.score[1] || m[12] > s2.delay + 0.3, was = s2.b;
        s2.ep = m[1];
        s2.own = m[2] ? 1 : 0;
        if (m[13] + m[14] > s2.score[0] + s2.score[1]) beep(740, 0.24);
        s2.score = [clamp(m[13], 0, 7), clamp(m[14], 0, 7)];
        checkEnd(s2);
        s2.delay = clamp(m[12], 0, 1.05);
        s2.by = m[15];
        const x = clamp(m[8], 60, 940), y = clamp(m[9], 54, 528);
        let off = [was.x - x, was.y - y];
        if (!fresh && was.vx * m[10] < -1e4 && s2.own !== s2.me) knock(soccer ? 1400 : 2300, 0.05, 0.3, 2);
        if (fresh || dist(off[0], off[1]) > 500) off = [0, 0];
        s2.b = { x: x + off[0], y: y + off[1], vx: clamp(m[10], -1450, 1450), vy: clamp(m[11], -1450, 1450) };
        s2.err = off;
        if (s2.own === s2.me) {     // my ball now, from exactly where I see it
          s2.err = [0, 0];
          s2.stuck = s2.held = s2.free = 0;
        }
      },
      draw(s2, seat3 = 0) {
        if (!soccer) return rink(s2, seat3);
        table("#227354");
        let edge = soccer ? "#d7f0bc" : "#4b98b7";
        if (soccer) for (let i = 0; i < 9; i += 2) box(53 + i * 99, 44, 98, 494, "#ffffff0d");
        line(500, 44, 500, 538, edge, 4);
        dot(500, 291, 80, "", edge, 4);
        for (let i = 0; i < 2; i++) {
          box(i ? 940 : 18, 200, 42, 182, ink, 8, vs[i], 5);
          box(i ? 800 : 51, 137, 149, 308, "", edge, 4);
          if (!soccer) for (let y of [125, 457]) dot(i ? 757 : 243, y, 45, "", red, 3);
          let p = s2.p[i];
          if (soccer)
            figures(p, i, (x, y, first) => {
              if (first) {
                line(x, 35, x, 547, "#331f33", 10);
                line(x - 1, 36, x - 1, 547, "#bab9af", 5);
              }
              let dir = i ? -1 : 1;
              box(x - 12, y - 19, 25, 38, vs[i], 7, ink, 3);
              line(x, y, x + dir * (p.k > 0.2 ? 27 : 13), y, ink, 11);
              ball(x, y, 11, "#ffb479");
            });
          else {
            dot(p.x, p.y, 35, ink);
            dot(p.x, p.y - 2, 31, i ? "#ff8b29" : "#087f82", vs[i], 5);
            ball(p.x, p.y - 4, 17, vs[i]);
          }
        }
        ball(s2.b.x, s2.b.y, 14, soccer ? paper : ink);
        if (s2.delay > 0) text("GET READY!", 500, 230, 41, soccer ? gold : ink, "Bangers");
      },
      score: (s2) => "Player 1    " + s2.score[0] + "   :   " + s2.score[1] + "    " + (s2.ai ? "Saloon" : "Player 2")
    };
  }
  function figures(p, i, fn) {
    ;
    [100, 213, 435, 674].forEach((a, j) => {
      let n = [1, 2, 3, 3][j];
      for (let t = 0; t < n; t++) fn(i ? 1e3 - a : a, p.y + (t - (n - 1) / 2) * 148, t === 0);
    });
  }
  var football = game(true);
  var hockey = game(false);
  var lanes = [
    [271, 85, 333, 27],
    [333, 27, 680, 27],
    [680, 27, 740, 92],
    [740, 92, 740, 565],
    [271, 85, 271, 456],
    [689, 116, 689, 567],
    [271, 405, 368, 490],
    [689, 405, 592, 490],
    [271, 200, 316, 262],
    [689, 200, 644, 262],
    [329, 356, 390, 423],
    [630, 356, 569, 423]
  ];
  var bumps = [
    [373, 142],
    [565, 142],
    [475, 235],
    [347, 302],
    [608, 302]
  ];
  function flipper(i, q) {
    let x = i ? 592 : 368, a = 0.43 - q * 1.08;
    return [x, 489, x + (i ? -1 : 1) * 83 * Math.cos(a), 489 + 83 * Math.sin(a)];
  }
  function pinArt(s2) {
    box(248, 3, 517, 594, "#592d31", 42, gold, 6);
    const panel = c.createLinearGradient(0, 20, 0, 580);
    panel.addColorStop(0, "#15455f");
    panel.addColorStop(0.52, "#31183e");
    panel.addColorStop(1, "#101735");
    box(262, 16, 488, 569, panel, 30, ink, 5);
    box(270, 24, 470, 552, "", 22, "#43e4db", 4);
    for (let n = 0; n < 36; n++) dot(295 + n * 79 % 383, 36 + n * 113 % 402, 1.8 + n % 3, "#fffae8a8");
    for (let i = 0; i < 5; i++) {
      let on = Math.floor(s2.t * 3) % 5 === i;
      dot(354 + i * 63, 64, 22, on ? gold : "#142639", on ? paper : mint, 3);
      text("\u2605", 354 + i * 63, 65, 23, on ? ink : gold, "serif");
    }
    for (let i = 0; i < 16; i++)
      line(480, 269, 480 + 200 * Math.cos(i * tau / 16), 269 + 235 * Math.sin(i * tau / 16), "#b28ded33", 3);
    for (let x of [271, 689])
      for (let y = 116; y < 391; y += 27)
        dot(x + (x < 400 ? 12 : -12), y, 4, (y + s2.t * 70) % 100 < 48 ? gold : red);
    for (let l of lanes) {
      line(...l, ink, 17);
      line(...l, "#a75229", 11);
      line(...l, gold, 4);
    }
    for (let [i, [x, y]] of bumps.entries()) {
      let lit = s2.flash[i] > 0;
      const hue = i % 2 ? "#ff5581" : "#29f8d3";
      const halo = c.createRadialGradient(x, y, 25, x, y, lit ? 94 : 60);
      halo.addColorStop(0, lit ? "#fff39c" : hue + "ac");
      halo.addColorStop(1, hue + "00");
      dot(x, y, lit ? 94 : 60, halo);
      if (lit) dot(x, y, 42 + (0.15 - s2.flash[i]) * 201, "", paper, 4);
      dot(x, y + 6, 39, "#0e1028");
      dot(x, y, 36, ink, hue, 4);
      dot(x, y, 29, lit ? paper : i % 2 ? red : mint, ink, 4);
      dot(x, y, 21, "", paper, 3);
      text("100", x, y, 17, ink, "Bangers");
    }
    for (const sign of [-1, 1])
      for (let k = 0; k < 3; k++) {
        const x = 476 + sign * (68 + k * 16);
        line(x, 358, x + sign * 9, 372, gold, 5);
        line(x + sign * 9, 372, x, 386, red, 5);
      }
    text("BLACK", 476, 337, 36, paper, "Bangers");
    text("GOLD", 476, 378, 54, gold, "Bangers");
    for (let i = 0; i < 2; i++) {
      let f = flipper(i, s2.fl[i]);
      line(...f, ink, 29);
      line(...f, red, 23);
      line(...f, paper, 5);
      dot(f[0], 489, 9, gold, ink, 3);
    }
    for (let y = 0; y < 9; y++) line(700, 511 + y * 6 + s2.power * 22, 731, 515 + y * 6 + s2.power * 22, paper, 3);
    const bloom = c.createRadialGradient(s2.b.x, s2.b.y, 0, s2.b.x, s2.b.y, 30);
    bloom.addColorStop(0, "#ffffffaa");
    bloom.addColorStop(1, "#aaffff00");
    dot(s2.b.x, s2.b.y, 30, bloom);
  }
  function launchState(s2) {
    s2.ready = true;
    s2.power = 0;
    s2.charging = false;
    s2.b = { x: 714, y: 495, vx: 0, vy: 0 };
    s2.msg = "Hold Space and release.";
  }
  var pin = {
    name: "Pinball",
    tip: "Space · launch     ← → or A/D · flippers. You have three balls.",
    init() {
      let s2 = { fl: [0, 0], t: 0, flash: [0, 0, 0, 0, 0], points: 0, lives: 3, best: record("pin", 0) };
      launchState(s2);
      return s2;
    },
    event(s2, e) {
      if (e.type !== "key" || e.code !== "Space" || !s2.ready) return;
      if (e.down) s2.charging = true;
      else if (s2.charging) {
        s2.b.vy = -1030 - 260 * s2.power;
        s2.ready = false;
        s2.charging = false;
        s2.msg = "Hit the lit bumpers!";
        beep(160, 0.11);
      }
    },
    tick(s2, dt, [k]) {
      s2.t += dt;
      s2.flash = s2.flash.map((x) => Math.max(0, x - dt));
      const active2 = [k.has("ArrowLeft") || k.has("KeyA"), k.has("ArrowRight") || k.has("KeyD")];
      for (let i = 0; i < 2; i++) s2.fl[i] = clamp(s2.fl[i] + dt * (active2[i] ? 13 : -8), 0, 1);
      if (s2.ready) {
        if (s2.charging) {
          s2.power = Math.min(1, s2.power + dt);
          s2.b.y = 495 + s2.power * 20;
        }
        return;
      }
      const b = s2.b;
      for (let j = 0; j < 4; j++) {
        b.vy += dt * 215;
        b.vx *= 1 - 0.061 * dt;
        b.vy *= 1 - 0.061 * dt;
        b.x += b.vx * dt / 4;
        b.y += b.vy * dt / 4;
        for (let l of lanes) segment(b, ...l, 18);
        if (b.x > 692 && b.vy > 0 && b.y > 455) {
          launchState(s2);
          return;
        }
        if (b.x > 690 && b.vy < 0 && b.y < 116) {
          b.vx = -610;
          b.vy = -385;
        }
        for (let i = 0; i < 2; i++) {
          let f = flipper(i, s2.fl[i]), up = active2[i] && s2.fl[i] < 1;
          if (segment(b, ...f, 24)) {
            const ex = f[2] - f[0], ey = f[3] - f[1], len = dist(ex, ey);
            const t = clamp(((b.x - f[0]) * ex + (b.y - f[1]) * ey) / (len * len), 0, 1);
            if (up) {
              let nx = -ey / len, ny = ex / len;
              if (ny > 0) {
                nx = -nx;
                ny = -ny;
              }
              const power = 560 + 620 * t;
              b.vx = nx * power + (i ? -1 : 1) * 60;
              b.vy = Math.min(-520, ny * power);
              knock(900, 0.05, 0.35, 2);
            }
          }
        }
        bumps.forEach(([x, y], i) => {
          if (dist(b.x - x, b.y - y) < 48 && bounce(b, x, y, 48, s2.flash[i] ? 0 : 80, 0.79) && !s2.flash[i]) {
            s2.flash[i] = 0.15;
            s2.points += 100;
            s2.best = record("pin", s2.points);
            beep(530 + i * 90, 0.12);
          }
        });
        let d = dist(b.vx, b.vy);
        if (d > 1100) {
          b.vx *= 1100 / d;
          b.vy *= 1100 / d;
        }
        if (b.y > 593 || b.x < 250 || b.y < 0 || b.x > 755) {
          s2.lives--;
          if (!s2.lives) s2.done = "Score " + s2.points + "  ·  best " + s2.best;
          else launchState(s2);
          return;
        }
      }
    },
    draw(s2) {
      pinArt(s2);
      text("SCORE", 124, 196, 29, paper, "Bangers");
      text(s2.points, 124, 251, 54, gold, "Bangers");
      text("BEST", 869, 196, 29, paper, "Bangers");
      text(s2.best, 869, 251, 54, mint, "Bangers");
      if (s2.ready) box(810, 380, 137 * s2.power, 10, gold, 5);
    },
    score: (s2) => "Balls  " + s2.lives + "  \xB7  " + s2.points + " pts"
  };

  // arcade.js
  var best = (s2, id3, n) => {
    s2.best = record(id3, n);
  };
  var common = (id3) => ({ t: 0, points: 0, best: record(id3, 0) });
  var score = (s2) => s2.points + " pts   ·   Best " + s2.best;
  var rodeo = {
    name: "Mechanical Bull",
    tip: "A/D or arrows · lean against the tilt. Keep the needle in the middle.",
    init: () => ({ ...common("rodeo"), lean: 0, v: 0, angle: 0, msg: "Press Space and hold on!" }),
    event(s2, e) {
      if (e.type === "key" && e.down && e.code === "Space") {
        s2.start = true;
        s2.msg = "Hold on!";
      }
    },
    tick(s2, dt, [k]) {
      if (!s2.start) return;
      s2.t += dt;
      let f = s2.t * (2.45 + s2.t * 0.065);
      s2.angle = 0.45 * Math.sin(f) + 0.15 * Math.sin(2.4 * f);
      let control = axis("KeyA", "KeyD", k) || axis("ArrowLeft", "ArrowRight", k);
      s2.v += (s2.lean * (1.3 + s2.t * 0.115) + s2.angle * (3 + s2.t * 0.63) + control * 6 - s2.v * 2.9) * dt;
      s2.lean += s2.v * dt;
      s2.points = Math.floor(s2.t * 100) / 100;
      if (Math.abs(s2.lean) > 1) {
        best(s2, "rodeo", s2.points);
        s2.done = "Fell after " + s2.points.toFixed(2) + " s · best " + s2.best.toFixed(2) + " s";
        beep(90, 0.32);
      }
    },
    draw(s2) {
      box(200, 510, 600, 40, red, 20, ink, 4);
      box(320, 510, 360, 40, gold, 18);
      box(430, 510, 140, 40, mint, 14);
      dot(500 + clamp(s2.lean, -1, 1) * 278, 530, 18, paper, ink, 4);
      if (!s2.start) box(319, 427, 362, 59, ink, 18, gold, 3);
      if (!s2.start) text("SPACE  •  START", 500, 456, 34, gold, "Bangers");
    },
    score: (s2) => s2.points.toFixed(2) + " s  ·  Best " + s2.best.toFixed(2) + " s"
  };
  var rush = {
    name: "Dusty Mile",
    tip: "← → or A/D · dodge obstacles and collect gold drops.",
    init: () => ({ ...common("rush"), x: 500, items: [], life: 3, next: 0 }),
    tick(s2, dt, [k]) {
      s2.t += dt;
      s2.x = clamp(s2.x + (axis("KeyA", "KeyD", k) || axis("ArrowLeft", "ArrowRight", k)) * 515 * dt, 240, 760);
      s2.next -= dt;
      if (s2.next <= 0) {
        s2.next = Math.max(0.31, 0.78 - s2.t * 0.011);
        let x = 280 + Math.floor(Math.random() * 5) * 110;
        s2.items.push({ x, y: -40, good: Math.random() < 0.42 });
      }
      for (let b of s2.items) {
        b.y += dt * Math.min(760, 255 + s2.t * 10);
        if (dist(b.x - s2.x, b.y - 500) < 50) {
          if (b.good) {
            s2.points += 25;
            beep(890);
          } else {
            s2.life--;
            beep(90);
            if (s2.life <= 0) {
              best(s2, "rush", s2.points);
              s2.done = "Range • " + s2.points + " points";
            }
          }
          b.y = 999;
        } else if (b.y > 630 && !b.good) s2.points += 5;
      }
      s2.items = s2.items.filter((b) => b.y <= 630);
    },
    draw(s2) {
      box(170, 0, 660, 600, "#ad6137", 16);
      const asphalt = c.createLinearGradient(210, 0, 790, 0);
      asphalt.addColorStop(0, "#201e35");
      asphalt.addColorStop(0.5, "#4c4658");
      asphalt.addColorStop(1, "#201e35");
      box(208, 0, 584, 600, asphalt);
      for (const x2 of [214, 770])
        for (let j = -1; j < 11; j++) {
          const y = j * 60 + s2.t * 300 % 60;
          box(x2, y, 16, 60, paper);
          box(x2, y, 16, 30, red);
        }
      for (let i = 0; i < 5; i++) line(280 + i * 110, 0, 280 + i * 110, 600, "#17192a30", 38);
      for (let x2 = 335; x2 < 780; x2 += 110)
        for (let y = -85 + s2.t * 300 % 88; y < 610; y += 88) box(x2, y, 5, 39, paper);
      for (let b of s2.items)
        if (b.good) {
          ball(b.x, b.y, 18, gold);
          text("$", b.x, b.y, 25, ink, "Bangers");
        } else {
          box(b.x - 35, b.y - 17, 70, 34, red, 6, ink, 4);
          for (let z = -22; z <= 22; z += 22) line(b.x + z - 6, b.y + 11, b.x + z + 6, b.y - 11, paper, 8);
        }
      let x = s2.x;
      for (const side of [-1, 1]) {
        const light = c.createLinearGradient(x, 340, x, 465);
        light.addColorStop(0, "#ffef9a00");
        light.addColorStop(1, "#ffef9a88");
        c.beginPath();
        c.moveTo(x + side * 13, 466);
        c.lineTo(x + side * 45, 340);
        c.lineTo(x + side * 3, 340);
        c.closePath();
        c.fillStyle = light;
        c.fill();
        box(x + side * 26 - 6, 474, 12, 23, ink, 4);
        box(x + side * 26 - 6, 521, 12, 23, ink, 4);
      }
      box(x - 33, 470, 66, 74, ink, 14);
      box(x - 27, 460, 54, 91, mint, 10, ink, 3);
      box(x - 22, 478, 44, 21, ink, 7);
      box(x - 21, 513, 42, 30, "#12645c", 4);
      line(x, 463, x, 477, paper, 8);
      for (const side of [-1, 1]) {
        dot(x + side * 17, 464, 6, "#fff8a4");
        dot(x + side * 17, 547, 6, "#ff4157");
      }
      text("LIVES", 91, 230, 30, gold, "Bangers");
      text(s2.life, 91, 287, 65, paper, "Bangers");
    },
    score
  };
  var drill = {
    name: "Gold Drill",
    tip: "Arrows or WASD · dig through the dirt. Collect gold, refuel and go around rocks.",
    init() {
      let s2 = { ...common("dig"), x: 7, y: 0, fuel: 34, cells: [], wait: 0 };
      for (let i = 0; i < 150; i++) {
        let r = Math.random();
        s2.cells.push(i < 15 ? 0 : r < 0.19 ? 1 : r < 0.36 ? 2 : r < 0.435 ? 3 : 4);
      }
      for (let i = 7; i < 150; i += 15) s2.cells[i] = i === 7 ? 0 : i === 82 ? 3 : 4;
      return s2;
    },
    tick(s2, dt, [k]) {
      if ((s2.wait -= dt) > 0) return;
      let dx = axis("ArrowLeft", "ArrowRight", k) || axis("KeyA", "KeyD", k), dy = dx ? 0 : axis("ArrowUp", "ArrowDown", k) || axis("KeyW", "KeyS", k);
      if (!dx && !dy) return;
      s2.wait = 0.15;
      let x = s2.x + dx, y = s2.y + dy, v = s2.cells[y * 15 + x];
      if (x < 0 || x >= 15 || y < 0 || y >= 10 || v === 1) return;
      s2.x = x;
      s2.y = y;
      s2.cells[y * 15 + x] = 0;
      s2.fuel--;
      if (v === 2) {
        s2.points += 100;
        beep(860);
      } else if (v === 3) {
        s2.fuel += 12;
        beep(550);
      } else if (v === 4) s2.points += 5;
      if (s2.fuel <= 0 || !s2.cells.includes(2)) {
        best(s2, "dig", s2.points);
        s2.done = "Haul " + s2.points + " pts";
      }
    },
    draw(s2) {
      for (let j = 0; j < 150; j++) {
        let x2 = 93 + j % 15 * 58, y2 = 38 + Math.floor(j / 15) * 58, v = s2.cells[j];
        box(x2 - 28, y2 - 28, 56, 56, v === 0 ? ink : v === 1 ? "#545168" : "#804333", 6);
        if (v) {
          line(x2 - 18, y2 - 22, x2 + 18, y2 - 22, "#ffcf874a", 4);
          line(x2 - 18, y2 + 21, x2 + 18, y2 + 21, "#26172b66", 6);
          dot(x2 + 13, y2 - 11, 4, "#200c193b");
          dot(x2 - 10, y2 + 13, 3, "#ffe58f46");
        }
        if (v === 2) ball(x2, y2, 14, gold);
        if (v === 3) text("+12", x2, y2, 20, mint);
        if (v === 1) line(x2 - 9, y2 - 9, x2 + 9, y2 + 9, "#817897", 8);
      }
      let x = 93 + s2.x * 58, y = 38 + s2.y * 58;
      box(x - 20, y - 16, 40, 32, mint, 8);
      line(x, y + 12, x, y + 25, gold, 12);
      dot(x, y, 9, ink);
    },
    score: (s2) => "Fuel " + s2.fuel + "  \xB7  " + score(s2)
  };
  var punch = {
    name: "Punch Meter",
    tip: "Press Space right in the middle. You have three tries.",
    init: () => ({ ...common("punch"), hits: [], x: 0, cool: 0 }),
    tick(s2, dt) {
      s2.t += dt;
      s2.cool = Math.max(0, s2.cool - dt);
      s2.x = Math.sin(s2.t * (3.25 + s2.hits.length * 0.5));
    },
    event(s2, e) {
      if (e.type !== "key" || !e.down || e.code !== "Space" || s2.cool) return;
      let n = Math.round(1e3 * (1 - Math.abs(s2.x)));
      s2.hits.push(n);
      s2.cool = 0.43;
      s2.points = Math.max(n, s2.points);
      best(s2, "punch", s2.points);
      beep(120 + n / 5);
      if (s2.hits.length === 3) s2.done = "Strongest punch  " + s2.points;
    },
    draw(s2) {
      line(500, 0, 500, 118, "#ac9882", 13);
      c.save();
      c.translate(500, 92);
      c.rotate(s2.cool * 1.6);
      box(-82, 0, 164, 258, red, 55, ink, 9);
      box(-82, 77, 164, 102, ink, 4);
      text("POW!", 0, 130, 54, gold, "Bangers");
      c.restore();
      box(98, 401, 804, 52, red, 24);
      box(330, 401, 340, 52, gold, 20);
      box(466, 401, 68, 52, mint, 8);
      line(500 + s2.x * 390, 383, 500 + s2.x * 390, 468, paper, 12);
      box(312, 494, 376, 74, ink, 22, gold, 4);
      text(s2.hits.join("   /   ") || "HIT IN THE GREEN ZONE", 500, 533, 36, paper, "Bangers");
    },
    score
  };
  var fur = [mint, gold, red, blue, "#ff94b3", gold, mint, red];
  function bearX(s2, i) {
    return 157 + i * 98 + 37 * Math.sin(s2.phase);
  }
  var claw = {
    name: "Claw",
    tip: "A/D, arrows or mouse · aim ahead. Space or click drops the claw.",
    init: () => ({
      ...common("claw"),
      x: 500,
      y: 103,
      dir: 0,
      tries: 5,
      phase: 0,
      wins: 0,
      toys: fur.map((_, i) => i),
      msg: "The belt speeds up after every catch."
    }),
    event(s2, e) {
      if (s2.dir || s2.done) return;
      if (e.type === "move" || e.type === "down") s2.x = clamp(e.x, 120, 880);
      if (e.type === "down" || e.type === "key" && e.down && e.code === "Space") {
        s2.dir = 1;
        s2.tries--;
        s2.msg = "Claw dropping…";
      }
    },
    tick(s2, dt, [k]) {
      if (s2.done) return;
      s2.phase += dt * (1.55 + s2.wins * 0.48);
      if (!s2.dir) {
        const dx = axis("KeyA", "KeyD", k) || axis("ArrowLeft", "ArrowRight", k);
        s2.x = clamp(s2.x + dx * dt * 330, 120, 880);
        return;
      }
      s2.y += dt * 425 * s2.dir;
      if (s2.dir === 1 && s2.y >= 435) {
        s2.dir = -1;
        s2.y = 435;
        const j = s2.toys.findIndex((i) => Math.abs(bearX(s2, i) - s2.x) <= 20 - s2.wins * 1.6);
        if (j >= 0) {
          s2.caught = s2.toys.splice(j, 1)[0];
          beep(765);
          s2.msg = "Got it! +100 points";
        } else {
          beep(130);
          s2.msg = "Just missed? Watch the belt direction.";
        }
      }
      if (s2.dir === -1 && s2.y <= 103) {
        s2.dir = 0;
        s2.y = 103;
        if (s2.caught != null) {
          s2.points += 100;
          s2.wins++;
          delete s2.caught;
          best(s2, "claw", s2.points);
        }
        if (!s2.tries) s2.done = "Catches  " + s2.wins + " / 5";
      }
    },
    draw(s2) {
      box(70, 24, 860, 550, "#22445a", 34, gold, 9);
      const curtain = c.createLinearGradient(0, 42, 0, 524);
      curtain.addColorStop(0, "#291e58");
      curtain.addColorStop(0.6, "#55347d");
      curtain.addColorStop(1, "#127b94");
      box(87, 42, 826, 482, curtain, 21, ink, 4);
      for (let i = 0; i < 32; i++) {
        const x = 123 + i * 137 % 746, y = 122 + i * 89 % 310;
        const size = 5 + 3 * Math.sin(s2.phase + 2 * i);
        line(x - size, y, x + size, y, "#ffa6df9e", 3);
        line(x, y - size, x, y + size, "#fff7c0ad", 3);
      }
      for (const x of [101, 899])
        for (let i = 0; i < 16; i++) dot(x, 98 + i * 25, 6, (i + Math.floor(s2.phase * 4)) % 3 ? mint : gold);
      text("\u2605   DUSTY   \u2605", 500, 239, 62, "#ffc58655", "Bangers");
      text("ARCADE", 500, 303, 79, "#75ffe74f", "Bangers");
      line(108, 70, 892, 70, ink, 14);
      line(108, 68, 892, 68, "#9cc5d1", 6);
      box(92, 507, 816, 44, ink, 21);
      for (let i = 0; i < 14; i++) {
        const x = 130 + i * 56 + Math.sin(s2.phase) * 18;
        dot(x, 529, 13, "#41607b");
        dot(x, 529, 5, "#89a5b2");
      }
      function toy(x, y, i) {
        const col = fur[i];
        dot(x, y + 21, 23, col, ink, 3);
        dot(x, y + 24, 14, paper);
        for (const sign of [-1, 1]) {
          dot(x + sign * 17, y + 32, 10, col, ink, 2);
          dot(x + sign * 17, y + 33, 5, paper);
          dot(x + sign * 24, y + 17, 9, col, ink, 2);
        }
        y -= 11;
        for (let k of [-1, 1]) {
          dot(x + k * 20, y - 20, 13, col, ink, 2);
          dot(x + k * 20, y - 20, 6, paper);
        }
        dot(x, y + 7, 31, "#15122a80");
        dot(x, y, 29, col, ink, 2);
        dot(x - 16, y + 7, 5, "#ff829c");
        dot(x + 16, y + 7, 5, "#ff829c");
        dot(x, y + 10, 12, paper);
        for (let k of [-1, 1]) {
          dot(x + k * 11, y - 4, 4, ink);
          dot(x + k * 11 + 1, y - 5, 1.4, paper);
        }
        dot(x, y + 7, 5, ink);
        line(x, y + 10, x, y + 14, ink, 2);
      }
      text("SPEED  " + (s2.wins + 1) + "   " + (Math.cos(s2.phase) > 0 ? "\u25B6" : "\u25C0"), 500, 377, 23, paper);
      for (let i of s2.toys) toy(bearX(s2, i), 470, i);
      if (s2.caught != null) toy(s2.x, s2.y + 46, s2.caught);
      if (!s2.dir) {
        c.setLineDash([6, 9]);
        line(s2.x, 180, s2.x, 442, "#ffdc8488", 2);
        c.setLineDash([]);
      }
      box(s2.x - 31, 55, 62, 31, gold, 9, ink, 3);
      line(s2.x, 80, s2.x, s2.y, paper, 8);
      for (let k of [-1, 1]) {
        line(s2.x, s2.y, s2.x + k * 41, s2.y + 38, mint, 11);
        line(s2.x + k * 41, s2.y + 38, s2.x + k * (s2.dir < 0 ? 11 : 28), s2.y + 69, mint, 11);
      }
      for (const k of [-1, 1]) dot(s2.x + k * 41, s2.y + 38, 8, gold, ink, 2);
      ball(s2.x, s2.y, 17, red);
    },
    score: (s2) => "Tries " + s2.tries + "  \xB7  " + score(s2)
  };

  // main.js
  var wheel = {
    name: "Wheel of Fortune",
    tip: "Space · spin or stop the wheel. You have three spins.",
    init: () => ({ a: 0, v: 0, round: 0, points: 0, best: record("wheel", 0), msg: "Spin the wheel!" }),
    event(s2, e) {
      if (e.type !== "key" || !e.down || e.code !== "Space" || s2.stop) return;
      if (s2.v === 0) {
        s2.v = 5 + Math.random() * 4;
        s2.msg = "Stop on the hundred!";
      } else s2.stop = true;
    },
    tick(s2, dt) {
      s2.a = (s2.a + s2.v * dt) % tau;
      if (s2.stop) {
        s2.v = Math.max(0, s2.v - dt * 8);
        if (!s2.v) {
          let n = [10, 20, 5, 50, 15, 0, 40, 5, 80, 10, 20, 100][(12 - Math.round(s2.a * 12 / tau)) % 12];
          s2.points += n;
          s2.stop = false;
          s2.msg = "+" + n + " points";
          beep(600);
          if (++s2.round === 3) {
            s2.best = record("wheel", s2.points);
            s2.done = s2.points + " points • best " + s2.best;
          }
        }
      }
    },
    draw(s2) {
      c.save();
      c.translate(500, 300);
      c.rotate(s2.a - tau / 4);
      c.translate(-500, -300);
      wheelFace();
      c.restore();
      text("\u25BC", 500, 33, 39, paper, "serif");
    },
    score: (s2) => s2.points + " b.  \xB7  " + s2.round + " / 3"
  };
  var games = {
    clock: clockDarts,
    darts,
    pool,
    football,
    hockey,
    chess,
    pin,
    drill,
    rush,
    rodeo,
    claw,
    punch,
    wheel
  };
  var multi = ["clock", "pool", "football", "darts", "chess", "hockey"];
  var audio = $("#audio");
  var jukebox = $("#jukebox");
  var songs = ["Bama Country", "Corncob", "Whiskey on the Mississippi"].map((name) => ({
    name,
    url: name + ".mp3"
  }));
  var track = -1;
  function listen(i) {
    track = i;
    pressTrack(i);
    audio.src = songs[i].url;
    audio.play().catch(() => {
      $("#music").textContent = "Couldn't play the song";
    });
    for (let [j, b] of [...$("#list").children].entries()) b.classList.toggle("active", i === j);
  }
  function playlist() {
    $("#list").replaceChildren();
    songs.forEach((s2, i) => {
      let b = document.createElement("button");
      b.textContent = "\u25B6\u3000" + s2.name;
      b.onclick = () => listen(i);
      $("#list").append(b);
    });
  }
  playlist();
  audio.volume = 0.44;
  audio.onended = () => listen((track + 1) % songs.length);
  audio.onplay = () => {
    jukebox.classList.add("playing");
    $("#music").textContent = "\u266B " + songs[track].name;
  };
  audio.onpause = () => {
    jukebox.classList.remove("playing");
    $("#music").textContent = "\u266B Jukebox";
  };
  $("#files").onchange = (e) => {
    let start2 = songs.length;
    for (let f of e.target.files) songs.push({ name: f.name, url: URL.createObjectURL(f) });
    playlist();
    if (songs.length > start2) listen(start2);
  };
  $("#close").onclick = () => jukebox.close();
  $("#music").onclick = () => {
    clearKeys();
    jukebox.showModal();
  };
  $("#sound").onclick = (e) => {
    let b = e.target;
    b.dataset.mute = b.dataset.mute ? "" : "1";
    b.textContent = b.dataset.mute ? "Sound ×" : "Sound ✓";
  };
  var id2 = "";
  var game2;
  var s;
  var mode = "";
  var connected = false;
  var seat2 = 0;
  var lastSync = 0;
  var active = true;
  var ready = false;
  var finished = false;
  var players = [/* @__PURE__ */ new Set(), /* @__PURE__ */ new Set()];
  var outgoing = (op, data) => {
    if (parent !== window) parent.postMessage({ op, data }, location.origin);
  };
  var send = (op, data) => outgoing(
    "packet",
    JSON.stringify({ id: id2, op, data }, (k, v) => typeof v === "number" ? Math.round(v * 1e3) / 1e3 : v)
  );
  var choice = $("#choice");
  // 29.12.: tables where a friend waits (game -> name): one E joins him (same as native/saloon.gd)
  var waits = {}, menu = false;
  var waitsAt = (g) => connected ? (g === "darts" ? ["darts", "clock"] : g === "clock" ? ["clock", "darts"] : [g]).find((x) => Object.hasOwn(waits, x)) || "" : "";
  function join(which) {
    select(which);
    withFriend();
  }
  function withFriend() {
    if (!connected) {
      choose(
        "Co-op",
        [["Back", () => select(id2)]],
        "First join the same Co-op room in Texas. Then both pick this game."
      );
      return;
    }
    mode = "waiting";
    send("join", outfit());
    choose("Waiting for opponent", [["Cancel", leave]], "Your friend only has to press E at this table.");
  }
  function choose(title, options, desc = "") {
    menu = false;
    viewButton.hidden = true;
    choice.replaceChildren();
    let h = document.createElement("h1");
    h.textContent = title;
    choice.append(h);
    if (desc) {
      let p = document.createElement("p");
      p.textContent = desc;
      choice.append(p);
    }
    for (let [t, f] of options) {
      let b = document.createElement("button");
      b.textContent = t;
      b.onclick = () => {
        b.blur();
        f();
      };
      choice.append(b);
    }
    choice.hidden = false;
    $("#again").hidden = true;
  }
  function clearKeys() {
    if (mode === "online" && seat2 === 1 && !game2?.table) send("action", { type: "release" });
    if (mode === "online" && game2?.table) players[seat2].clear();
    keys.clear();
    players[0].clear();
    if (mode !== "online") players[1].clear();
    if (s) {
      s.pull = null;
      s.aim = s.sight = null;
      s.charging = false;
    }
  }
  function exitWorld() {
    stopStage();
    delete document.body.dataset.game;
    active = false;
    clearKeys();
    outgoing("exit");
  }
  jukebox.onclose = () => {
    if (!id2) exitWorld();
  };
  function leave(switching = false) {
    $("#promote")?.remove();
    stopStage();
    delete document.body.dataset.game;
    if (mode === "online" || mode === "waiting") send("leave");
    game2 = s = null;
    id2 = mode = "";
    seat2 = 0;
    players = [/* @__PURE__ */ new Set(), /* @__PURE__ */ new Set()];
    keys.clear();
    $("#room").hidden = $("#help").hidden = true;
    $("#play").hidden = true;
    $("#gauge").hidden = true;
    $("#back").textContent = "\u2039 Texas";
    choice.hidden = true;
    if (switching !== true) exitWorld();
  }
  function back() {
    hsShow("");
    if (jukebox.open) {
      jukebox.close();
      return;
    }
    if (id2) {
      leave();
      return;
    }
    if (parent === window) location.href = "../";
    else {
      active = false;
      clearKeys();
      outgoing("exit");
    }
  }
  $("#back").onclick = back;
  var easy = false;
  var looks2 = [];
  function outfit() {
    try {
      return JSON.parse(parent.spurOutfit || "[]");
    } catch {
      return [];
    }
  }
  function select(which) {
    if (!which || !ready) return;
    hsShow("");
    if (which === "music") {
      $("#room").hidden = $("#help").hidden = true;
      $("#play").hidden = false;
      $("#bar").hidden = $("#play footer").hidden = true;
      startStage("music", 0, [outfit()]);
      $("#music").click();
      return;
    }
    if (id2) leave(true);
    $("#bar").hidden = $("#play footer").hidden = false;
    id2 = which;
    game2 = games[id2];
    $("#back").textContent = "‹ Back";
    $("#room").hidden = $("#help").hidden = true;
    $("#play").hidden = false;
    $("#title").textContent = game2?.name || "Arcade";
    $("#tip").textContent = game2?.tip || "Pick a game";
    $("#score").textContent = $("#msg").textContent = "";
    c.clearRect(0, 0, 1e3, 600);
    if (id2 === "arcade") {
      choose("Arcade", [
        ["Dusty Mile  ·  racing", () => select("rush")],
        ["Gold Drill  ·  gold digging", () => select("drill")]
      ]);
      return;
    }
    if (multi.includes(id2)) {
      let picks = [["Two on one computer", () => start("local")]];
      if (id2 === "darts" || id2 === "pool")
        picks.push([id2 === "pool" ? "Solo · Six Pockets" : "Solo · Nine Targets", () => start("challenge")]);
      picks.push(["Against the computer", () => start("ai")]);
      picks.push([
        "With a friend via Co-op",
        withFriend
      ]);
      if (id2 === "darts" || id2 === "clock")
        picks.push([
          id2 === "darts" ? "Switch to 1 – 20" : "Switch to 301",
          () => select(id2 === "darts" ? "clock" : "darts")
        ]);
      if (id2 === "darts" || id2 === "clock") {
        picks.push([
          easy ? "Difficulty · easy" : "Difficulty · hard",
          () => {
            easy = !easy;
            select(id2);
          }
        ]);
        if (easy) $("#tip").textContent = "Click a target. Co-op is always played on hard.";
      }
      const friend = waitsAt(id2);
      if (friend) picks.unshift(["E  ·  Join " + waits[friend], () => join(friend)]);
      choose(game2.name, picks, $("#tip").textContent);
      menu = true;
      return;
    }
    start("solo");
  }
  var viewButton = document.createElement("button");
  viewButton.id = "view";
  viewButton.hidden = true;
  viewButton.title = "Switch camera (C)";
  $("#again").before(viewButton);
  function switchCamera(top) {
    parent.spurTop = top;
    viewButton.textContent = ["darts", "clock", "rush", "drill", "wheel", "claw", "pin"].includes(id2) ? top ? "C · Full view" : "C \xB7 Detail" : top ? "C \xB7 At the table" : "C · Top view";
  }
  viewButton.onclick = () => {
    switchCamera(!parent.spurTop);
    viewButton.blur();
  };
  var scoreKey = "";
  function updateScore() {
    const panel = $("#score");
    const label = game2.score(s).replace("Player 2", s.ai ? "Saloon" : "Player 2");
    if (label === scoreKey && panel.textContent) return;
    const previous = scoreKey;
    scoreKey = label;
    if (id2 !== "football" && id2 !== "hockey") {
      panel.textContent = label;
      return;
    }
    panel.replaceChildren();
    for (const [tag, value] of [
      ["span", "Player 1"],
      ["b", s.score[0]],
      ["", "  :  "],
      ["b", s.score[1]],
      ["span", s.ai ? "Saloon" : "Player 2"]
    ]) {
      const node2 = tag ? document.createElement(tag) : document.createTextNode("");
      node2.textContent = value;
      panel.append(node2);
    }
    if (previous && s.score[0] + s.score[1] > 0) {
      const goal = document.createElement("div");
      goal.id = "goal";
      goal.textContent = "GOAL!";
      $("#stage").append(goal);
      goal.animate(
        [
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1.1, offset: 0.24 },
          { opacity: 1, scale: 1, offset: 0.72 },
          { opacity: 0, translate: "0 -28px" }
        ],
        780
      ).onfinish = () => goal.remove();
    }
  }
  function start(m) {
    scoreKey = "";
    viewButton.hidden = ![
      "chess",
      "pool",
      "hockey",
      "football",
      "pin",
      "darts",
      "clock",
      "rush",
      "drill",
      "claw",
      "wheel"
    ].includes(id2);
    switchCamera(false);
    mode = m;
    if (m === "challenge") {
      game2 = id2 === "pool" ? trickShots : bounty;
      $("#title").textContent = game2.name;
      $("#tip").textContent = id2 === "darts" ? (easy ? "Click the gold target. " : "Release the mouse in the green band. ") + "Narrower rings give 2× or 3× more, a streak multiplies points up to 3×." : game2.tip;
    }
    endTime = 0;
    s = game2.init();
    document.body.dataset.game = id2;
    startStage(id2, seat2, m === "online" ? looks2 : [outfit()]);
    s.ai = m === "ai";
    s.online = m === "online";
    s.me = seat2;
    lastMouse = null;
    lateMove = null;
    lastTurn = 0;
    if (id2 === "darts" || id2 === "clock") s.easy = easy && !s.online;
    if (id2 === "hockey" && s.ai)
      $("#tip").textContent = "Mouse, WASD or arrows · defend the bottom goal and shoot up.";
    const hint = $("#tip");
    const parts = hint.textContent.split(/(Space|WASD|A\/D|W\/S|Enter|← →|↑ ↓|arrows|Mouse)/g);
    hint.replaceChildren(
      ...parts.map((part, index) => {
        if (index % 2 === 0) return part;
        const cap = document.createElement("kbd");
        cap.textContent = part;
        return cap;
      })
    );
    players = [/* @__PURE__ */ new Set(), /* @__PURE__ */ new Set()];
    keys.clear();
    choice.hidden = true;
    finished = false;
    $("#again").hidden = m === "online";
    lastSync = 0;
    if (m === "online")
      $("#tip").textContent = "You are player " + (seat2 + 1) + " \xB7 " + (game2.live ? "Mouse, WASD or arrows" + (id2 === "football" ? " · click or F to kick." : "") : game2.tip);
  }
  $("#again").onclick = () => {
    if (mode !== "online") start(mode);
    $("#again").blur();
  };
  function lost(t) {
    mode = "";
    s = null;
    choose(t, [["Back to the game", leave]]);
  }
  window.addEventListener("message", (e) => {
    if (e.source !== parent || e.origin !== location.origin || parent === window) return;
    let { op, data } = e.data;
    if (op === "close") {
      if (jukebox.open) jukebox.close();
      if (id2) leave(true);
      active = false;
      return;
    }
    if (op === "station" && ready && data) {
      active = true;
      select(data);
      return;
    }
    if (op === "join" && ready && data) {
      active = true;
      join(data);
      return;
    }
    if (op === "waits") {
      waits = data || {};
      if (active && menu && !choice.hidden) select(id2);
      return;
    }
    if (op === "connected") {
      connected = !!data;
      if (!connected && ["online", "waiting"].includes(mode)) lost("Connection lost");
      return;
    }
    if (op !== "packet") return;
    let m;
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    if (!id2 || m?.id !== id2) return;
    if (m.op === "start" && mode === "waiting") {
      seat2 = m.seat;
      looks2 = m.looks || [];
      start("online");
    } else if (m.op === "left" && mode === "online" && !finished) lost("Opponent left");
    else if (m.op === "busy" && mode === "waiting") lost("This table is taken");
    else if (game2?.table) {
      if (mode === "online" && m.op === "live" && s) game2.take(s, m.data);
    } else if (mode === "online" && m.op === "state" && seat2 === 1 && m.data && typeof m.data === "object") s = m.data;
    else if (mode === "online" && m.op === "action" && seat2 === 0 && m.data) apply(m.data, 1);
  });
  // Table football and air hockey: the mallet / the rows go exactly as far as the mouse goes. Only the way counts, not the
  // place: a hand that went over the edge and turns back moves them at once (same as _follow in native/saloon.gd).
  var lastMouse = null, lastTurn = 0;
  function onScreen(x, y) {
    const [a, b, xx, xy, yx, yy, , wx, wy] = JSON.parse(bridge.spurProjection), [cx, cy, w, h] = crops[id2];
    const u = (x - cx) / w, v = (y - cy) / h, k = 1 + u * (wx - 1) + v * (wy - 1);
    return [(a + (xx * u * wx + yx * v * wy) / k) * innerWidth, (b + (xy * u * wx + yy * v * wy) / k) * innerHeight];
  }
  function follow(e) {
    const was = lastMouse;
    lastMouse = [e.clientX, e.clientY];
    if (!was || !bridge.spurProjection) return;
    const p = s.p[seat2], [x0, y0, x1, y1] = game2.limits(seat2), dx = e.clientX - was[0], dy = e.clientY - was[1];
    const steps = clamp(Math.ceil(Math.hypot(dx / innerWidth, dy / innerHeight) / 0.12), 1, 8);
    let to = p.mouse || [p.x, p.y];
    for (let i = 0; i < steps; i++) {
      const [sx, sy] = onScreen(to[0], to[1]), [x, y] = pointer({ clientX: sx + dx / steps, clientY: sy + dy / steps }, s);
      to = [clamp(x, x0, x1), clamp(y, y0, y1)];
    }
    action({ type: "move", x: to[0], y: to[1] });
  }
  function apply(e, who) {
    if (!s || s.done || s.ai && !game2.live && s.turn === 1) return;
    if (e.type === "release") {
      players[who].clear();
      if (s.turn === who) s.pull = s.aim = s.sight = null;
      return;
    }
    if (mode === "online" && !game2.live && s.turn !== who) return;
    if (e.type === "key") {
      if (typeof e.code !== "string" || e.code.length > 16) return;
      if (e.down) players[who].add(e.code);
      else players[who].delete(e.code);
    } else if (!["down", "move", "up"].includes(e.type) || !Number.isFinite(e.x) || !Number.isFinite(e.y) || Math.abs(e.x) > 2e3 || Math.abs(e.y) > 2e3)
      return;
    game2.event?.(s, { ...e, seat: who });
    if (e.type !== "move") lastSync = 0;
  }
  function action(e, p = 0) {
    if (!s || s.done || !choice.hidden) return;
    if (mode === "online" && game2.table) apply(e, seat2);     // your own side runs here, on both computers
    else if (mode === "online" && seat2 === 1) send("action", e);
    else apply(e, p);
  }
  var map = { ArrowLeft: "KeyA", ArrowRight: "KeyD", ArrowUp: "KeyW", ArrowDown: "KeyS", Enter: "KeyF" };
  function key(e, down) {
    if (!active || jukebox.open || e.altKey || e.ctrlKey || e.metaKey) return;
    let k = e.code;
    if (down && !e.repeat && k === "Escape") {
      back();
      return;
    }
    if (down && !e.repeat && k === "KeyE" && menu && !choice.hidden && waitsAt(id2)) {
      e.preventDefault();
      join(waitsAt(id2));
      return;
    }
    if (e.repeat || !choice.hidden) return;
    if (["Space", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(k)) e.preventDefault();
    if (k === "KeyC" && !viewButton.hidden) {
      if (down) switchCamera(!parent.spurTop);
      return;
    }
    if (down) {
      keys.add(k);
      audioUnlock();
    } else keys.delete(k);
    let second = mode === "local" && game2?.live && !!map[k];
    if (game2?.live && map[k]) k = map[k];
    action({ type: "key", code: k, down }, second ? 1 : 0);
  }
  window.onkeydown = (e) => key(e, true);
  window.onkeyup = (e) => key(e, false);
  window.onblur = clearKeys;
  window.addEventListener("pointerdown", audioUnlock);
  var moveAt = 0;
  var lateMove = null;
  var endTime = 0;
  for (let type of ["down", "move", "up", "cancel"])
    board.addEventListener("pointer" + type, (e) => {
      if (!s || !e.isPrimary) return;
      if (type === "cancel") {
        clearKeys();
        return;
      }
      if (type === "down") board.setPointerCapture(e.pointerId);
      if (type === "move" && (!["claw", "football", "hockey"].includes(id2) && !e.buttons)) return;
      if (game2?.table) {     // the hidden pointer may be anywhere, a click always kicks
        if (type === "move") follow(e);
        if (type === "down") action({ type, x: 0, y: 0 });
        return;
      }
      // The newest move is never dropped: it waits for its turn (animate sends it).
      const wait = mode === "online" && seat2 === 1 ? 33 : game2?.live ? 0 : 24;
      if (type === "move" && performance.now() - moveAt < wait) {
        lateMove = e;
        return;
      }
      lateMove = null;
      moveAt = type === "down" ? 0 : performance.now();
      let [x, y] = pointer(e, s);
      if (type === "move" && !bridge.spurProjection) return;
      if (id2 === "claw") x = clamp(x, 120, 880);
      if (type === "down" && (x < 0 || y < 0 || x > 1e3 || y > 600)) return;
      action({ type, x, y });
    });
  var prev = 0;
  function animate(now) {
    requestAnimationFrame(animate);
    let dt = clamp((now - prev) / 1e3, 0, 0.066);
    prev = now;
    if (!active || !ready) return;
    if (jukebox.open) {
      renderStage({}, null, now);
      return;
    }
    if (!id2) {
      return;
    }
    if (!s || finished) return;
    board.style.cursor = game2?.table && choice.hidden ? "none" : "";
    if (lateMove && performance.now() - moveAt >= 33) {
      const [x, y] = pointer(lateMove, s);
      lateMove = null;
      moveAt = performance.now();
      action({ type: "move", x: id2 === "claw" ? clamp(x, 120, 880) : x, y });
    }
    if (seat2 === 0 || game2.table) {
      let steps = Math.ceil(dt * 120);
      for (let i = 0; i < steps && !s.done; i++) game2.tick?.(s, dt / steps, players);
      if (s.ai && !game2.live && s.turn === 1 && !s.done && !s.next) {
        s.wait = (s.wait || 0) + dt;
        if (s.wait > (id2 === "chess" ? 1.32 : 0.68)) {
          s.wait = 0;
          computer(s, id2);
        }
      }
      if (mode === "online" && game2.table) {
        const turn = s.ep * 100 + s.score[0] + s.score[1];
        if (turn !== lastTurn) {     // the ball changes hands or a goal: this one must arrive
          lastTurn = turn;
          send("live", game2.packet(s));
        }
        if (now - lastSync > 28) {
          lastSync = now;
          bridge.spurFast = JSON.stringify({ id: id2, op: "live", data: game2.packet(s) });
        }
      } else if (mode === "online" && (now - lastSync > (game2.live || s.roll || s.aim ? 50 : 180) || s.done && !endTime)) {
        lastSync = now;
        send("state", s);
      }
    }
    c.clearRect(0, 0, 1e3, 600);
    c.save();
    if (!renderStage(s, game2, now)) game2.draw(s, seat2);
    c.restore();
    updateScore();
    $("#msg").textContent = s.msg || "";
    const gauge = $("#gauge");
    gauge.hidden = !["clock", "darts", "pool"].includes(id2);
    if (!gauge.hidden) {
      const strength = id2 === "pool" ? s.pull ? Math.min(1, Math.hypot(s.pull[0] - s.balls[0].x, s.pull[1] - s.balls[0].y) / 246) : 0 : s.aim ? s.power || 0 : 0;
      gauge.value = strength;
      if (id2 !== "pool" && !s.bounty) $("#msg").textContent = (s.msg || "") + "  \xB7  " + s.points.join(" / ");
    }
    if (s.promote && !document.querySelector("#promote")) {
      const menu = document.createElement("div");
      menu.id = "promote";
      menu.style.cssText = "position:absolute;display:flex;flex-direction:column;gap:8px;right:3%;z-index:5";
      ["Queen", "Rook", "Bishop", "Knight"].forEach((label, i) => {
        const b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => action({ type: "down", x: 860, y: 187 + i * 60 });
        menu.append(b);
      });
      $("#stage").append(menu);
    }
    if (!s.promote) $("#promote")?.remove();
    if (s.done) {
      if (!endTime) endTime = now;
      if (now - endTime < (id2 === "chess" || id2 === "rodeo" ? 1150 : id2 === "punch" ? 450 : 520)) return;
      finished = true;
      beep(750, 0.24);
      choose(
        s.done,
        mode === "online" ? [["Back to the game", leave]] : [
          ["Play again", () => start(mode)],
          ["Back to the game", leave]
        ]
      );
    }
  }
  document.fonts.ready.then(() => {
    ready = true;
    $("#music").hidden = true;
    $("#room").hidden = $("#help").hidden = true;
    active = false;
    outgoing("ready");
    requestAnimationFrame(animate);
  }).catch((e) => {
    console.error(e);
    $("#loading").textContent = "The mini game didn't load. Reload the page.";
  });
})();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/

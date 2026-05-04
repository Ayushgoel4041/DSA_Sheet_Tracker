import "dotenv/config";
import mongoose from "mongoose";
import Chapter from "./models/Chapter.js";
import Problem from "./models/Problem.js";

const chaptersData = [
  {
    title: "Arrays & Hashing",
    slug: "arrays-hashing",
    summary: "Frequency maps, two pointers, prefix sums.",
    orderIndex: 1,
    problems: [
      {
        subtopic: "Basics",
        title: "Problem 1 — Contains Duplicate",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=leetcode+contains+duplicate",
        leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/",
        articleUrl: "https://www.geeksforgeeks.org/check-if-a-key-is-present-in-every-segment-of-size-k-in-an-array/",
      },
      {
        subtopic: "Basics",
        title: "Problem 2 — Valid Anagram",
        orderIndex: 2,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=valid+anagram+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/valid-anagram/",
        articleUrl: "https://www.geeksforgeeks.org/check-whether-two-strings-are-anagram-of-each-other/",
      },
      {
        subtopic: "Hash map patterns",
        title: "Problem 3 — Two Sum",
        orderIndex: 3,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=two+sum+neetcode",
        leetcodeUrl: "https://leetcode.com/problems/two-sum/",
        articleUrl: "https://en.wikipedia.org/wiki/Subset_sum_problem",
      },
      {
        subtopic: "Hash map patterns",
        title: "Problem 4 — Group Anagrams",
        orderIndex: 4,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=group+anagrams",
        leetcodeUrl: "https://leetcode.com/problems/group-anagrams/",
        articleUrl: "https://www.geeksforgeeks.org/python-group-list-of-dictionary-characters/",
      },
    ],
  },
  {
    title: "Two Pointers",
    slug: "two-pointers",
    summary: "Sorted arrays, pair sums, partitioning.",
    orderIndex: 2,
    problems: [
      {
        subtopic: "Pair search",
        title: "Problem 1 — Valid Palindrome",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=valid+palindrome+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/",
        articleUrl: "https://www.geeksforgeeks.org/program-check-string-palindrome-not/",
      },
      {
        subtopic: "Pair search",
        title: "Problem 2 — Two Sum II (sorted)",
        orderIndex: 2,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=two+sum+ii+sorted",
        leetcodeUrl: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
        articleUrl: "https://www.geeksforgeeks.org/two-pointers-technique/",
      },
    ],
  },
  {
    title: "Sliding Window",
    slug: "sliding-window",
    summary: "Subarrays with constraints.",
    orderIndex: 3,
    problems: [
      {
        subtopic: "Fixed / variable window",
        title: "Problem 1 — Best Time to Buy and Sell Stock",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=best+time+buy+sell+stock",
        leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
        articleUrl: "https://www.geeksforgeeks.org/stocks-buy-sell/",
      },
      {
        subtopic: "Fixed / variable window",
        title: "Problem 2 — Longest Substring Without Repeating",
        orderIndex: 2,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=longest+substring+without+repeating",
        leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        articleUrl: "https://www.geeksforgeeks.org/length-of-the-longest-substring-without-repeating-characters/",
      },
    ],
  },
  {
    title: "Stack",
    slug: "stack",
    summary: "Parentheses, monotonic stack.",
    orderIndex: 4,
    problems: [
      {
        subtopic: "Classic",
        title: "Problem 1 — Valid Parentheses",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=valid+parentheses+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/",
        articleUrl: "https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/",
      },
      {
        subtopic: "Classic",
        title: "Problem 2 — Daily Temperatures",
        orderIndex: 2,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=daily+temperatures+stack",
        leetcodeUrl: "https://leetcode.com/problems/daily-temperatures/",
        articleUrl: "https://www.geeksforgeeks.org/next-greater-element/",
      },
    ],
  },
  {
    title: "Binary Search",
    slug: "binary-search",
    summary: "Sorted search, bounds, answers on monotonic predicate.",
    orderIndex: 5,
    problems: [
      {
        subtopic: "Arrays",
        title: "Problem 1 — Binary Search",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=binary+search+leetcode+704",
        leetcodeUrl: "https://leetcode.com/problems/binary-search/",
        articleUrl: "https://www.geeksforgeeks.org/binary-search/",
      },
      {
        subtopic: "Arrays",
        title: "Problem 2 — Search in Rotated Sorted Array",
        orderIndex: 2,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=rotated+sorted+array+search",
        leetcodeUrl: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
        articleUrl: "https://www.geeksforgeeks.org/search-an-element-in-a-sorted-and-pivoted-array/",
      },
      {
        subtopic: "Competitive twist",
        title: "Problem 3 — Codeforces Binary Search warmup",
        orderIndex: 3,
        level: "Tough",
        youtubeUrl: "https://www.youtube.com/results?search_query=codeforces+binary+search+tutorial",
        codeforcesUrl: "https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/251921/problem/A",
        articleUrl: "https://cp-algorithms.com/num_methods/binary_search.html",
      },
    ],
  },
  {
    title: "Linked List",
    slug: "linked-list",
    summary: "Reversal, cycles, merge.",
    orderIndex: 6,
    problems: [
      {
        subtopic: "Pointers",
        title: "Problem 1 — Reverse Linked List",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=reverse+linked+list+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/",
        articleUrl: "https://www.geeksforgeeks.org/reverse-a-linked-list/",
      },
      {
        subtopic: "Pointers",
        title: "Problem 2 — Merge Two Sorted Lists",
        orderIndex: 2,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=merge+two+sorted+lists",
        leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/",
        articleUrl: "https://www.geeksforgeeks.org/merge-two-sorted-linked-lists/",
      },
      {
        subtopic: "Fast & slow",
        title: "Problem 3 — Linked List Cycle",
        orderIndex: 3,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=floyd+cycle+detection",
        leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/",
        articleUrl: "https://en.wikipedia.org/wiki/Cycle_detection#Floyd's_Tortoise_and_Hare",
      },
    ],
  },
  {
    title: "Trees",
    slug: "trees",
    summary: "Traversals, BST, DFS/BFS.",
    orderIndex: 7,
    problems: [
      {
        subtopic: "Traversal",
        title: "Problem 1 — Maximum Depth of Binary Tree",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=max+depth+binary+tree",
        leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
        articleUrl: "https://www.geeksforgeeks.org/height-of-binary-tree/",
      },
      {
        subtopic: "Traversal",
        title: "Problem 2 — Same Tree",
        orderIndex: 2,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=same+tree+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/same-tree/",
        articleUrl: "https://www.geeksforgeeks.org/check-identical-binary-tree/",
      },
      {
        subtopic: "BST",
        title: "Problem 3 — Validate BST",
        orderIndex: 3,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=validate+bst",
        leetcodeUrl: "https://leetcode.com/problems/validate-binary-search-tree/",
        articleUrl: "https://www.geeksforgeeks.org/a-program-to-check-if-a-binary-tree-is-bst-or-not/",
      },
    ],
  },
  {
    title: "Graphs",
    slug: "graphs",
    summary: "BFS/DFS, components, topo sort.",
    orderIndex: 8,
    problems: [
      {
        subtopic: "Grid BFS",
        title: "Problem 1 — Number of Islands",
        orderIndex: 1,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=number+of+islands+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/number-of-islands/",
        articleUrl: "https://www.geeksforgeeks.org/find-number-of-islands/",
      },
      {
        subtopic: "Topo",
        title: "Problem 2 — Course Schedule",
        orderIndex: 2,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=course+schedule+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/course-schedule/",
        articleUrl: "https://www.geeksforgeeks.org/find-whether-it-is-possible-to-finish-all-tasks-or-not/",
      },
    ],
  },
  {
    title: "Dynamic Programming",
    slug: "dynamic-programming",
    summary: "1D/2D states, memoization.",
    orderIndex: 9,
    problems: [
      {
        subtopic: "1D DP",
        title: "Problem 1 — Climbing Stairs",
        orderIndex: 1,
        level: "Easy",
        youtubeUrl: "https://www.youtube.com/results?search_query=climbing+stairs+dp",
        leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/",
        articleUrl: "https://www.geeksforgeeks.org/count-ways-reach-nth-stair-using-step-1-2-or-3/",
      },
      {
        subtopic: "1D DP",
        title: "Problem 2 — House Robber",
        orderIndex: 2,
        level: "Medium",
        youtubeUrl: "https://www.youtube.com/results?search_query=house+robber+leetcode",
        leetcodeUrl: "https://leetcode.com/problems/house-robber/",
        articleUrl: "https://www.geeksforgeeks.org/find-maximum-possible-stolen-value-from-houses/",
      },
      {
        subtopic: "2D DP",
        title: "Problem 3 — Longest Common Subsequence",
        orderIndex: 3,
        level: "Tough",
        youtubeUrl: "https://www.youtube.com/results?search_query=lcs+dynamic+programming",
        leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/",
        articleUrl: "https://www.geeksforgeeks.org/longest-common-subsequence-dp-4/",
      },
    ],
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/dsa-sheet";
  await mongoose.connect(uri);

  await Problem.deleteMany({});
  await Chapter.deleteMany({});

  for (const ch of chaptersData) {
    const { problems, ...chapterFields } = ch;
    const chapter = await Chapter.create(chapterFields);
    for (const p of problems) {
      await Problem.create({
        ...p,
        chapter: chapter._id,
      });
    }
  }

  console.log("Seed complete:", chaptersData.length, "chapters");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});

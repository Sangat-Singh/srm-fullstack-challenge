const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.post("/bfhl", (req, res) => {
  const data = req.body.data || [];

  const invalid_entries = [];
  const duplicate_edges = [];
  const validEdges = [];
  const seen = new Set();

  for (let item of data) {
    item = item.trim();

    if (!/^[A-Z]->[A-Z]$/.test(item)) {
      invalid_entries.push(item);
      continue;
    }

    const [parent, child] = item.split("->");

    if (parent === child) {
      invalid_entries.push(item);
      continue;
    }

    if (seen.has(item)) {
      duplicate_edges.push(item);
      continue;
    }

    seen.add(item);
    validEdges.push([parent, child]);
  }

  const tree = {};
  const children = new Set();
  const nodes = new Set();

  for (let [p, c] of validEdges) {
    if (!tree[p]) tree[p] = [];
    tree[p].push(c);

    children.add(c);
    nodes.add(p);
    nodes.add(c);
  }

  const roots = [...nodes].filter(node => !children.has(node));

  function makeTree(node) {
    const obj = {};

    if (tree[node]) {
      for (let child of tree[node]) {
        obj[child] = makeTree(child);
      }
    }

    return obj;
  }

  function depth(node) {
    if (!tree[node]) return 1;

    let max = 0;

    for (let child of tree[node]) {
      max = Math.max(max, depth(child));
    }

    return max + 1;
  }

  const hierarchies = roots.map(root => ({
    root: root,
    tree: { [root]: makeTree(root) },
    depth: depth(root)
  }));

  let largest_tree_root = "";
  let maxDepth = 0;

  for (let h of hierarchies) {
    if (h.depth > maxDepth) {
      maxDepth = h.depth;
      largest_tree_root = h.root;
    }
  }

  res.json({
    user_id: "sangat_24042026",
    email_id: "ss1029@srmist.edu.in",
    college_roll_number: "RA2311003010843",
    invalid_entries,
    duplicate_edges,
    hierarchies,
    summary: {
      total_trees: hierarchies.length,
      total_cycles: 0,
      largest_tree_root
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
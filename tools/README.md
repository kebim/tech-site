# How to add tools (no coding needed for calculators)

1. Open `write-tool.html` on your site, fill the form, check the live preview, press **Download file**.
2. On GitHub open the `tools` folder -> Add file -> Upload files -> drop the file -> Commit.
3. Wait 1-2 minutes. The tool, its menu entry and its home-page card appear automatically.
A new group name creates a new menu entry.

## Calculator file (written by hand)
    ---
    id: amdahl                       (unique; lowercase letters, numbers, hyphens)
    group: Computer architecture     (existing group name or a new one)
    title: Amdahl's law
    desc: One-line description.
    inputs: f = Fraction improved = 0.8 | s = Speedup = 4
    outputs: Overall speedup = 1/((1-f)+f/s) | Limit = 1/(1-f)
    ---
    <p>Optional notes shown under the calculator (HTML).</p>

Inputs are  name = Label = default  separated by |.  Outputs are  Label = formula  separated by |.
In formulas use + - * / % ( ) , ^ for power, and sqrt pow log log2 log10 abs sin cos tan floor ceil round min max PI.

## Custom tool (HTML + JavaScript)
Header with `type: custom` (optional `wide: yes`), then HTML, then a `<script>` block. Inside the script, `$("id")` finds an element by id.
Optional header lines for either type:  `after: tool-id`  or  `before: tool-id`  to choose the position.

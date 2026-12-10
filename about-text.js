/* Short explanation shown under each tool: id -> [what it does, how to use it]. Edit freely. */
window.TOOL_ABOUT={
"base": [
"Converts a whole number between binary, octal, decimal and hexadecimal.",
"Type a number in any box and the other three update instantly. Use it to check homework answers and to practise the grouping shortcuts."
],
"chmod": [
"Builds Linux file permission modes by ticking read, write and execute for owner, group and others.",
"Tick the boxes to see the numeric mode (such as 755) and the symbolic form, then copy the chmod command. Each digit is r=4, w=2, x=1."
],
"subnet": [
"Calculates the network address, mask, broadcast address and usable host range for an IPv4 address with a prefix.",
"Enter an address with a prefix, such as 192.168.10.37/26. Use it to plan subnets and to check your manual answers."
],
"logic": [
"Generates a truth table for any Boolean expression using the variables A to D.",
"Write an expression with & (AND), | (OR), ^ (XOR) and ! (NOT), for example (A & B) | !C, and compare the table with your own working."
],
"kmap": [
"Simplifies a Boolean function to its minimal sum-of-products form with the Quine-McCluskey method.",
"Choose the number of variables, list the minterms and optional don't-cares, then read the simplified expression beside the Karnaugh map."
],
"ff": [
"A step-by-step simulator for D, T, JK and SR flip-flops.",
"Set the inputs, toggle the clock and watch Q change only on the clock edge. The behaviour of each type is clear after a few clicks."
],
"sched": [
"Simulates CPU scheduling with FCFS, SJF, SRTF and Round Robin and draws a Gantt chart.",
"Enter one process per line as name,arrival,burst and pick an algorithm. The waiting and turnaround times let you compare algorithms."
],
"twos": [
"Shows how a signed integer is stored in two's complement with 4, 8, 16 or 32 bits.",
"Enter a decimal value and a width to see the bits, the hex value and the invert-and-add-one steps for negative numbers."
],
"sim": [
"An interactive simulator for logic gates, universal gates, small circuits and flip-flops.",
"Pick a tab, click the input switches and watch the signals change. Build NOT, AND, OR and XOR from NAND or NOR, and study the timing diagrams of flip-flops."
],
"builder": [
"A drag-and-drop board for designing your own digital circuit.",
"Add switches, gates and lamps, drag wires from output dots to input dots, then test every input and read the generated truth table."
],
"address-bits": [
"Calculates how many memory locations, and how much memory, a given number of address bits can select.",
"Enter the number of address bits and the bytes per location. Each extra address bit doubles the memory."
],
"amat": [
"Computes the average memory access time (AMAT) of a cache.",
"Enter the hit time, miss rate and miss penalty. It shows how a small miss rate can slow the average access a lot."
],
"amdahl": [
"Applies Amdahl's law to estimate the overall speedup when only part of a program is improved.",
"Enter the fraction of time that is improved and its speedup. The result shows the overall speedup and the theoretical limit."
],
"cpu-time": [
"Calculates CPU execution time and MIPS from instruction count, cycles per instruction and clock rate.",
"Enter the three values to compare designs. Lower CPI or a faster clock shortens execution time."
],
"float32": [
"Breaks a decimal number into the sign, exponent and fraction bits of a 32-bit IEEE 754 float.",
"Type a number such as -18.625 or 0.1 to see its bit pattern and why some decimals cannot be stored exactly."
],
"lmc": [
"A Little Man Computer simulator that runs assembly programs on 100 mailboxes.",
"Choose an example or write your own program, press Assemble, then Step or Run. Watch the program counter, accumulator and memory change."
],
"paging": [
"Splits a virtual address into a page number and an offset for a chosen page size.",
"Enter a decimal virtual address and a page size in KB. The physical address is the frame number times the page size plus the offset."
],
"pipeline-speedup": [
"Estimates the speedup of a pipelined processor when stalls are present.",
"Enter the number of stages and the average stall cycles per instruction to see the speedup and the efficiency."
],
"text-bits": [
"Shows the code point and UTF-8 bytes of every character you type, in any language.",
"Type text in English or Nepali to see how many bytes each character needs, with the hex and binary of each byte."
],
"transfer-time": [
"Estimates how long a file takes to transfer over a link of a given speed.",
"Enter the file size in megabytes and the link speed in megabits per second. Real transfers are slower because of protocol overhead."
],
"ip-inspector": [
"Explains an IPv4 address: its class, type (private, public, loopback, link-local), binary form and reverse-DNS name.",
"Type an address to learn whether it is routable, or to find out why a device shows an address like 169.254.x.x."
],
"vlsm": [
"Plans variable-length subnets (VLSM) for a list of host requirements.",
"Enter a network such as 192.168.1.0/24 and the number of hosts needed in each subnet. Blocks are allocated from largest to smallest."
],
"ipv6": [
"Expands and compresses IPv6 addresses and identifies their type.",
"Paste an IPv6 address to see its full and shortest forms and whether it is loopback, link-local, unique local, multicast or global."
],
"mac-tool": [
"Converts MAC address formats and builds the EUI-64 interface ID and link-local IPv6 address.",
"Enter a MAC address in any format to see the colon, hyphen and Cisco forms and its multicast and locally-administered bits."
],
"ports": [
"A searchable list of well-known network ports and the protocols that use them.",
"Type a port number or a service name such as 443 or SSH to see what it is used for when checking firewalls and services."
],
"http-status": [
"A searchable reference of HTTP status codes with troubleshooting hints.",
"Search by code or meaning, for example 502 or redirect, and read what usually causes it and where to look first."
],
"tcp-throughput": [
"Calculates the maximum TCP throughput allowed by window size and round-trip time, and the bandwidth-delay product.",
"Enter the window size, RTT and link bandwidth to see why a fast link can still feel slow over long distances."
],
"net-troubleshoot": [
"A guided checklist for common network problems, with commands for Windows and Linux.",
"Choose a symptom and follow the numbered steps from the nearest device outward, copying each command to run it."
],
"latency": [
"Measures HTTPS response time from your browser to a website, five times in a row.",
"Enter an https address and press Test. This is not an ICMP ping, but it shows relative delay and whether a site is reachable from your network."
],
"cron": [
"Explains a five-field cron expression in plain English and lists the next run times.",
"Type an expression such as */15 9-17 * * 1-5 to check a schedule before adding it to crontab."
],
"ls-octal": [
"Converts between ls -l permission strings and octal modes.",
"Enter -rwxr-x--- to get 750, or 644 to get -rw-r--r--, and see what the owner, group and others can do."
],
"umask": [
"Shows the default file and directory permissions produced by a umask.",
"Enter a umask such as 022 to see that new files get 644 and new directories get 755."
],
"bytes": [
"Converts a size in bytes to KiB, MiB and GiB (powers of 1024) and to KB, MB and GB (powers of 1000).",
"Enter a number of bytes to see why disk makers and operating systems report different sizes."
],
"linux-cheatsheet": [
"A searchable cheat sheet of everyday Linux commands.",
"Type part of a command or a task, or filter by category, then copy the example to your terminal."
],
"cmd-builder": [
"Builds find, grep, tar and rsync commands from simple form options.",
"Choose a command, fill in the fields and copy the generated line. Read it before running it, especially options that delete files."
],
"systemd-unit": [
"Generates a systemd service unit file and the commands to install it.",
"Fill in the name, command, user and restart policy, then copy the unit file and the systemctl commands."
]
};

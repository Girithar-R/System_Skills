Algorithm Tour – Cross Language Implementation
Overview

In this task, I implemented two fundamental algorithms:
Binary Search (Iterative)
Merge Sort (Recursive)

Each algorithm was implemented in:
C++
Python
JavaScript

The goal was not just to make them work, but to observe how the same idea behaves different among programming languages.

1️⃣ Binary Search

Binary Search works on a sorted array and repeatedly divides the search space in half.

Time Complexity: O(log n)
Space Complexity: O(1)

2️⃣ Merge Sort

Merge Sort follows the divide-and-conquer approach:
Divide the array into two halves,
Recursively sort both halves,
Merge the sorted halves

Time Complexity: O(n log n)
Space Complexity: O(n) (extra memory for merging)

Observations and Comparison
 1. Control Flow and Expressiveness

One of the first things I noticed was how different the syntax is.

Python is the most concise. There are no braces or semicolons, and indentation defines the structure. The code looks clean and readable.

C++ is more structured. Every variable type is to be declared, and semicolons are required.

JavaScript is somewhere in between them. It uses braces like C++, but variables are dynamically typed like Python.

Python felt the most simplest and shortest in terms of lines of code.

 2. Memory Usage Patterns

C++ gives more control over memory. Arrays are fixed size, and memory handling is more explicit.

Python handles memory automatically. When slicing lists in merge sort, new lists are created automatically.

JavaScript also handles memory automatically with garbage collection.

In Merge Sort:

C++ uses temporary arrays during merging.

Python uses list slicing , which creates new lists while adding them.

JavaScript uses slice() and concat(), which also create new arrays.

So although all three use extra memory, Python and JavaScript abstract the details, while C++ makes it more visible.

 3. Error Handling and Safety

This is where major differences appear.

C++ can cause segmentation faults if invalid indices are accessed.

Python throws an IndexError.

JavaScript returns undefined for out-of-bounds access.

But Python feels safer as errors are clearly reported and easier to debug.

 4. Debugging Experience

During debugging:

In Python, using print() was simple and effective.

In JavaScript, console.log() works similarly.

In C++, debugging required more careful compilation and sometimes using a debugger like gdb.

Overall:

Python debugging was fastest.

JavaScript was convenient in browser/Node environments.

C++ required more setup.

What I Learned

The algorithmic logic remains the same, regardless of language.
Syntax and memory handling change how we implement details.
Python prioritizes readability and speed of writing.
C++ prioritizes performance and control.
JavaScript provides flexibility and ease of execution.

Conclusion

If I had to summarize:

Most readable → Python
Most control → C++
Most flexible → JavaScript

This comparison helped me appreciate how different languages shape the way we think about problem-solving, even when the underlying logic is identical.
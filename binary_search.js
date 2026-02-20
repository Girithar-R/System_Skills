function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor(left + (right - left) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

let arr = [2, 4, 6, 8, 10, 12];
let target = 8;

let result = binarySearch(arr, target);

if (result !== -1) {
    console.log("Element found at index", result);
} else {
    console.log("Element not found");
}

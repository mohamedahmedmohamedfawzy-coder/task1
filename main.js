function triagePatients(patients) {
  const treatedImmediately = [];
  const normalTreated = [];
  const missingDataList = [];

  patients.forEach(patient => {
    if (!patient.hasData) {
      missingDataList.push(patient);
      return;
    }

    if (patient.condition === "critical") {
      treatedImmediately.push(patient);
    } else {
      normalTreated.push(patient);
    }
  });

  normalTreated.sort((a, b) => b.severity - a.severity);

  return {
    treatedImmediately,
    normalTreated,
    missingDataList
  };
}

const incomingPatients = [
  { name: "Alice", severity: 3, hasData: true, condition: "normal" },
  { name: "Bob", severity: 5, hasData: false, condition: "normal" }, 
  { name: "Charlie", severity: 2, hasData: true, condition: "critical" }, 
  { name: "David", severity: 5, hasData: true, condition: "normal" }, 
  { name: "Eva", severity: 1, hasData: true, condition: "normal" } 
];

const triageResult = triagePatients(incomingPatients);
console.log(triageResult);
//////////////////////////
function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
}
const arr1 = [1, 2, 3, 4, 5];
const arr2 = [1, 3, 2, 4, 5];
const arr3 = [5, 5, 5];

console.log(isSorted(arr1));
console.log(isSorted(arr2));
console.log(isSorted(arr3));

//////////////////////////
function getGreaterThan(arr, value) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > value) {
      result.push(arr[i]);
    }
  }
  return result;
}
const numbers = [10, 5, 20, 8, 15];
const threshold = 9;

console.log(getGreaterThan(numbers, threshold));

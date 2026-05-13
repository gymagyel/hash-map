class HashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }
  hash(key) {
  let hashCode = 0;

  const primeNumber = 31;
  for (let i = 0; i < key.length; i++) {
    hashCode = 
    (primeNumber * hashCode + key.charCodeAt(i))
    % this.capacity;
  }

  return hashCode;
} 
set(key, value) {
  const index = this.hash(key);

  if (this.size >= this.capacity * this.loadFactor) {
  this.resize();
}

  if (index < 0 || index >= this.buckets.length) {
    throw new Error("Trying to access index out of bounds");
  }
    // If bucket empty, create empty array
  if (!this.buckets[index]) {
    this.buckets[index] = [];
  }
 // Check if key already exists
  for (let pair of this.buckets[index]) {
    if (pair[0] === key) {
      pair[1] = value;
      return;
    }
  }

  this.buckets[index].push([key, value]);
  this.size++;
}


get(key) {
  const index = this.hash(key);

  const bucket = this.buckets[index];

  if (!bucket) {
    return null;
  }

  for (let pair of bucket) {
    if (pair[0] === key) {
      return pair[1];
    }
  }

  return null;
}


has(key) {
  return this.get(key) !== null;
}

remove(key) {
  const index = this.hash(key);

  const bucket = this.buckets[index];

  if (!bucket) {
    return false;
  }

  for (let i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      bucket.splice(i, 1);
      this.size--;
      return true;
    }
  }

  return false;
}

length() {
  let count = 0;

  for (let bucket of this.buckets) {
    if (bucket) {
      count += bucket.length;
    }
  }

  return count;
}

keys() {
  const keysArray = [];

  for (let bucket of this.buckets) {
    if (bucket) {
      for (let pair of bucket) {
        keysArray.push(pair[0]);
      }
    }
  }

  return keysArray;
}

values() {
  const valuesArray = [];

  for (let bucket of this.buckets) {
    if (bucket) {
      for (let pair of bucket) {
        valuesArray.push(pair[1]);
      }
    }
  }

  return valuesArray;
}

entries() {
  const entriesArray = [];

  for (let bucket of this.buckets) {
    if (bucket) {
      for (let pair of bucket) {
        entriesArray.push(pair);
      }
    }
  }

  return entriesArray;
}

clear() {
  this.buckets = new Array(this.capacity);
}

resize() {
  const oldBuckets = this.buckets;

  this.capacity *= 2;

  this.buckets = new Array(this.capacity);

  this.size = 0;

  for (let bucket of oldBuckets) {
    if (bucket) {
      for (let pair of bucket) {
        this.set(pair[0], pair[1]);
      }
    }
  }
}

}

const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('moon', 'silver')

console.log(test.get("apple"));

console.log(test.has("banana"));

console.log(test.remove("dog"));

console.log(test.length());

console.log(test.keys());

console.log(test.values());

console.log(test.entries());

console.log(test.capacity);

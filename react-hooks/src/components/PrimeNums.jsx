import { useMemo, useState } from "react";
import { format } from "date-fns";
import { useTime } from "../custom-hooks";

function PrimeNums() {
  const [selectedNum, setSelectedNum] = useState(100);
  const time = useTime();

  const primes = useMemo(() => {
    const result = [];
    for (let i = 2; i < selectedNum; i++) {
      if (isPrime(i)) {
        result.push(i);
      }
    }

    return result;
  }, [selectedNum]);

  function handleNumChange(e) {
    setSelectedNum(Math.min(100000, Number(e.target.value)));
  }

  return (
    <div>
      <p>{format(time, "hh:mm:ss a")}</p>

      <h1>Prime Numbers</h1>
      <form>
        <label htmlFor="num">Enter your number:</label>
        <input type="number" value={selectedNum} onChange={handleNumChange} />
      </form>

      <p>
        There are {primes.length} prime numbers betwween 1 and {selectedNum}:
        <br />
        {primes.join(", ")}
      </p>
    </div>
  );
}

function isPrime(num) {
  if (!Number.isInteger(num)) return false;
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const limit = Math.sqrt(num);
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}

export default PrimeNums;

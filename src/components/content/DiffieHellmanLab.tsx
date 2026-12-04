/** @jsxImportSource preact */
import { useEffect, useId, useState } from 'preact/hooks';
import './diffie-hellman-lab.css';

const MODULUS = 23;
const GENERATOR = 5;
const PRIVATE_EXPONENTS = Array.from({ length: MODULUS - 2 }, (_, index) => index + 1);

function modPow(base: number, exponent: number): number {
  let result = 1;
  let factor = base % MODULUS;

  for (let remaining = exponent; remaining > 0; remaining = Math.floor(remaining / 2)) {
    if (remaining % 2 === 1) {
      result = (result * factor) % MODULUS;
    }
    factor = (factor * factor) % MODULUS;
  }

  return result;
}

function Formula({ base, exponent, result }: { base: number; exponent: number; result: number }) {
  return (
    <>
      <span class="dh-lab__spoken">{base}의 {exponent}제곱을 {MODULUS}으로 나눈 나머지는 {result}</span>
      <code aria-hidden="true">{base}<sup>{exponent}</sup> mod {MODULUS} = <strong>{result}</strong></code>
    </>
  );
}

export default function DiffieHellmanLab() {
  const [aliceExponent, setAliceExponent] = useState(3);
  const [bobExponent, setBobExponent] = useState(4);
  const [interactive, setInteractive] = useState(false);
  const aliceId = useId();
  const bobId = useId();

  useEffect(() => setInteractive(true), []);

  const alicePublicValue = modPow(GENERATOR, aliceExponent);
  const bobPublicValue = modPow(GENERATOR, bobExponent);
  const parties = [
    { name: 'A', symbol: 'X', exponent: aliceExponent, publicValue: alicePublicValue, receivedValue: bobPublicValue },
    { name: 'B', symbol: 'Y', exponent: bobExponent, publicValue: bobPublicValue, receivedValue: alicePublicValue },
  ];

  return (
    <section class="dh-lab" aria-label="Diffie–Hellman 계산 실습" data-pagefind-ignore>
      <p class="dh-lab__parameters">
        공개 매개변수 <code>p = {MODULUS}</code> <code>g = {GENERATOR}</code>
      </p>
      <div class="dh-lab__inputs">
        <label for={aliceId}>
          <span>A의 비밀 지수 a</span>
          <select
            id={aliceId}
            value={aliceExponent}
            onChange={(event) => setAliceExponent(Number(event.currentTarget.value))}
            disabled={!interactive}
          >
            {PRIVATE_EXPONENTS.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label for={bobId}>
          <span>B의 비밀 지수 b</span>
          <select
            id={bobId}
            value={bobExponent}
            onChange={(event) => setBobExponent(Number(event.currentTarget.value))}
            disabled={!interactive}
          >
            {PRIVATE_EXPONENTS.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div class="dh-lab__results" role="status">
        {parties.map(({ name, symbol, exponent, publicValue, receivedValue }) => (
          <div class="dh-lab__party" key={name}>
            <p>{name}가 계산한 값</p>
            <dl>
              <div>
                <dt>보낸 공개값 {symbol}</dt>
                <dd><Formula base={GENERATOR} exponent={exponent} result={publicValue} /></dd>
              </div>
              <div>
                <dt>공유 비밀값 S</dt>
                <dd><Formula base={receivedValue} exponent={exponent} result={modPow(receivedValue, exponent)} /></dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

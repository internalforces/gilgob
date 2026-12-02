/** @jsxImportSource preact */
import { useEffect, useId, useState } from 'preact/hooks';
import './biometric-threshold.css';

const SCORE_BINS = [
  { similarity: 20, impostor: 8, genuine: 0 },
  { similarity: 40, impostor: 7, genuine: 1 },
  { similarity: 50, impostor: 3, genuine: 1 },
  { similarity: 60, impostor: 2, genuine: 6 },
  { similarity: 80, impostor: 0, genuine: 12 },
];

const IMPOSTOR_TOTAL = SCORE_BINS.reduce((total, bin) => total + bin.impostor, 0);
const GENUINE_TOTAL = SCORE_BINS.reduce((total, bin) => total + bin.genuine, 0);

export default function BiometricThreshold() {
  const [similarityThreshold, setSimilarityThreshold] = useState(60);
  const [isDistance, setIsDistance] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const modeId = useId();
  const thresholdId = useId();

  useEffect(() => setHydrated(true), []);

  // d = 100 − s이므로 거리와 유사도의 수락 집합은 같은 기준으로 계산할 수 있다.
  const threshold = isDistance ? 100 - similarityThreshold : similarityThreshold;
  const scoreLabel = isDistance ? '거리' : '유사도';
  const comparison = isDistance ? 'd ≤' : 's ≥';
  let falseAcceptances = 0;
  let falseRejections = 0;
  for (const bin of SCORE_BINS) {
    if (bin.similarity >= similarityThreshold) {
      falseAcceptances += bin.impostor;
    } else {
      falseRejections += bin.genuine;
    }
  }
  const far = (100 * falseAcceptances) / IMPOSTOR_TOTAL;
  const frr = (100 * falseRejections) / GENUINE_TOTAL;

  return (
    <section class="biometric-threshold" aria-label="생체인식 임계값 시뮬레이터" data-pagefind-ignore>
      {hydrated && (
        <div class="biometric-threshold__controls">
          <div class="biometric-threshold__mode">
            <label for={modeId}>점수 방식</label>
            <select
              id={modeId}
              value={isDistance ? 'distance' : 'similarity'}
              onChange={(event) => setIsDistance(event.currentTarget.value === 'distance')}
            >
              <option value="similarity">유사도</option>
              <option value="distance">거리</option>
            </select>
          </div>
          <div class="biometric-threshold__slider">
            <div class="biometric-threshold__scale">
              <label for={thresholdId}>임계값</label>
              <span aria-hidden="true">{threshold}</span>
            </div>
            <input
              id={thresholdId}
              type="range"
              min="0"
              max="100"
              step="1"
              value={threshold}
              aria-valuetext={`${scoreLabel} ${threshold}`}
              onInput={(event) => {
                const value = event.currentTarget.valueAsNumber;
                setSimilarityThreshold(isDistance ? 100 - value : value);
              }}
            />
            <div class="biometric-threshold__scale biometric-threshold__ends" aria-hidden="true">
              <span>0</span>
              <span>100</span>
            </div>
          </div>
        </div>
      )}
      <div class="biometric-threshold__result" role="status" aria-atomic="true">
        <p class="biometric-threshold__rule">
          수락 조건 <strong>{scoreLabel} {comparison} {threshold}</strong>
        </p>
        <dl class="biometric-threshold__rates">
          <div class="biometric-threshold__far">
            <dt><strong>FAR</strong> <span>타인을 수락</span></dt>
            <dd>
              {falseAcceptances}/{IMPOSTOR_TOTAL} ({far}%)
              <span class="biometric-threshold__bar" aria-hidden="true">
                <span style={{ width: `${far}%` }} />
              </span>
            </dd>
          </div>
          <div class="biometric-threshold__frr">
            <dt><strong>FRR</strong> <span>본인을 거부</span></dt>
            <dd>
              {falseRejections}/{GENUINE_TOTAL} ({frr}%)
              <span class="biometric-threshold__bar" aria-hidden="true">
                <span style={{ width: `${frr}%` }} />
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

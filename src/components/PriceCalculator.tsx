import { useState } from "react";
import { formatMoney } from "../lib/format";
import type { Plan } from "../lib/types";
import styles from "./PriceCalculator.module.css";

interface Props {
  plans: Plan[];
  gpsDevicePrice: number;
}

export default function PriceCalculator({ plans, gpsDevicePrice }: Props) {
  const [slug, setSlug] = useState((plans.find((p) => p.highlighted) ?? plans[0]).slug);
  const [useGps, setUseGps] = useState(false);
  const [wanted, setWanted] = useState(10);

  const plan = plans.find((p) => p.slug === slug) ?? plans[0];
  const vehicles = Math.min(wanted, plan.maxVehicles);
  const monthly = vehicles * (useGps ? plan.gpsPricePerVehicle : plan.pricePerVehicle);

  return (
    <div className={styles.calculator}>
      <h3>Estimate your price</h3>

      <label className={styles.field}>
        Plan
        <select value={slug} onChange={(e) => setSlug(e.target.value)}>
          {plans.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <fieldset className={styles.tracking}>
        <legend>Tracking</legend>
        <label>
          <input type="radio" name="tracking" checked={!useGps} onChange={() => setUseGps(false)} />
          Phone
        </label>
        <label>
          <input type="radio" name="tracking" checked={useGps} onChange={() => setUseGps(true)} />
          GPS device
        </label>
      </fieldset>

      <label className={styles.field}>
        Vehicles: {vehicles} of {plan.maxVehicles}
        <input
          type="range"
          min={1}
          max={plan.maxVehicles}
          value={vehicles}
          style={{ backgroundSize: `${((vehicles - 1) / (plan.maxVehicles - 1)) * 100}% 100%` }}
          onChange={(e) => setWanted(Number(e.target.value))}
        />
      </label>

      <output className={styles.total}>
        <strong>{formatMoney(monthly)} / month</strong>
        {useGps && <span>plus {formatMoney(vehicles * gpsDevicePrice)} once for the GPS devices</span>}
      </output>
    </div>
  );
}

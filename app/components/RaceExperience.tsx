'use client';

import { ArrowDown, ArrowRight, ArrowUpRight, Dumbbell, Footprints, PersonStanding, RotateCcw, Users } from 'lucide-react';
import styles from './RaceExperience.module.css';

const stations = [
  { name: 'SkiErg', measure: '1,000 m', icon: ArrowUpRight },
  { name: 'Sled Push', measure: '50 m', icon: ArrowDown },
  { name: 'Sled Pull', measure: '50 m', icon: ArrowUpRight },
  { name: 'Burpee Broad Jumps', measure: '80 m', icon: PersonStanding },
  { name: 'Rowing', measure: '1,000 m', icon: RotateCcw },
  { name: 'Farmers Carry', measure: '200 m', icon: Dumbbell },
  { name: 'Sandbag Lunges', measure: '100 m', icon: Footprints },
  { name: 'Wall Balls', measure: '100 reps', icon: Dumbbell },
];

const benefits = [
  { title: 'Run stronger', text: 'Build your pace across all 8 km.' },
  { title: 'Master the stations', text: 'Get technique coaching on sleds, carries, lunges and wall balls.' },
  { title: 'Take off tired legs', text: 'Practice going straight from a station into the next run.' },
  { title: 'Know your numbers', text: 'Finish with a time and a clear list of what to improve.' },
];

const groups = [
  { label: 'Go solo', count: 1 },
  { label: 'Pair up', count: 2 },
  { label: 'Bring a team of four', count: 4 },
];

export default function RaceExperience() {
  return (
    <>
      <section className={styles.simulation} id="race-simulation" aria-labelledby="race-title">
        <div className={styles.banner}><span className={styles.checker} aria-hidden="true" />Race Simulations Now at Phoenix<span className={styles.checker} aria-hidden="true" /></div>
        <div className={styles.inner}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Phoenix Fitness Race Simulation</p>
            <h2 id="race-title"><span>Feel <i>Race Day</i></span><span>Before <em>Race Day</em></span></h2>
          </div>
          <div className={styles.stats} aria-label="Race simulation format">
            <div><strong>8 <span>km</span></strong><small>RUNNING</small></div>
            <div><strong>8</strong><small>WORKOUT<br />STATIONS</small></div>
            <div><strong>1</strong><small>CLOCK</small></div>
          </div>
          <h3 className={styles.instruction}>Run 1 km. Hit a station. Repeat 8 times.</h3>
          <div className={styles.stationGrid}>
            {stations.map(({ name, measure, icon: Icon }, index) => (
              <article className={styles.station} key={name}>
                <div className={styles.lap}><span>RUN 1 KM</span></div>
                <Icon className={styles.stationIcon} strokeWidth={1.7} aria-hidden="true" />
                <h4>{name}</h4><strong>{measure}</strong><span className={styles.stationNumber}>{index + 1}</span>
              </article>
            ))}
          </div>
          <div className={styles.booking}>
            <a className={styles.button} href="https://wa.me/919880537297?text=Hi%2C%20I%27d%20like%20to%20reserve%20a%20race%20simulation%20slot">Reserve My Slot <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className={styles.training} id="race-training" aria-labelledby="training-title">
        <div className={styles.trainingInner}>
          <div className={styles.trainingCopy}>
            <h2 id="training-title">Don&apos;t Just Enter.<br /><em>Arrive Ready.</em></h2>
            <p className={styles.trainingLead}>Build up to race day with coached race training.</p>
            <div className={styles.benefits}>
              {benefits.map((benefit) => <article key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}
            </div>
          </div>
          <aside className={styles.enrolCard}>
            <h3>First-timers and experienced racers are both welcome.</h3>
            <div className={styles.groupList}>{groups.map((group) => <div className={styles.group} key={group.label}><span>{group.label}</span><span className={styles.people}>{Array.from({ length: group.count }, (_, index) => <Users key={index} size={17} fill="currentColor" />)}</span></div>)}</div>
            <a className={`${styles.button} ${styles.enrolButton}`} href="https://wa.me/919880537297?text=Hi%2C%20I%27d%20like%20to%20enrol%20in%20race%20training">Enrol Now <ArrowDown size={16} /></a>
          </aside>
        </div>
        {/* <p className={styles.disclaimer}>Independent simulation run by Phoenix Fitness. Not affiliated with or endorsed by HYROX.</p> */}
      </section>
      <div className={styles.contactBar}>
        <h3>Contact Us for Pricing</h3>
        <div><a href="https://wa.me/919880537297">WhatsApp Us</a><a href="tel:+919880537297">Call Now</a></div>
      </div>
    </>
  );
}

'use client';

import { motion } from 'framer-motion';
import { MapPin, Ruler, Play, ExternalLink } from 'lucide-react';
import SectionHeading from '../SectionHeading/SectionHeading';
import { KANNAMANGALA_BRANCH } from '@/app/data/constants';
import styles from './styles.module.css';

export default function Locations() {

    const scrollToPricing = () => {
        const pricingSection = document.getElementById('pricing');
        if (pricingSection) {
            const navHeight = 80;
            const top = pricingSection.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <section id="locations" className={styles.section}>
            <div className={styles.container}>
                <SectionHeading subtitle="7,500 sq.ft of pure fitness in Kannamangala, Bengaluru">
                    Find Your <span className={styles.highlight}>Pride</span>
                </SectionHeading>
                <div className={styles.grid}>
                    {[KANNAMANGALA_BRANCH].map((branch, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className={styles.card}
                        >
                            <div className={styles.header}>
                                <div className={styles.iconWrapper}>
                                    <MapPin size={24} />
                                </div>
                                <div className={styles.size}>
                                    <Ruler size={18} /> {branch.size}
                                </div>
                            </div>
                            <h4 className={styles.title}>{branch.name}</h4>
                            <p className={styles.address}>{branch.address}</p>
                            <div className={styles.ctaGroup}>
                                <button
                                    className={styles.cta}
                                    onClick={scrollToPricing}
                                >
                                    View Pricing <Play size={16} className={styles.playIcon} />
                                </button>
                                <a
                                    href={branch.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.ctaLocation}
                                >
                                    View Location <ExternalLink size={14} />
                                </a>
                                <span className={styles.exploreMore}>Explore More</span>
                                <a
                                    href="https://offers.phoenix-fitness.co/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.ctaLocation}
                                >
                                    Next Room <ExternalLink size={14} />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

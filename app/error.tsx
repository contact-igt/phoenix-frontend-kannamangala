'use client';

import { AlertCircle, ArrowRight, Home, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { KANNAMANGALA_BRANCH } from '@/app/data/constants';
import styles from './thank-you/styles.module.css';

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    const branchName = KANNAMANGALA_BRANCH.name;

    console.error(error);

    return (
        <main className={styles.container}>
            <div className={styles.background} aria-hidden="true">
                <div className={styles.gradientOrb1} />
                <div className={styles.gradientOrb2} />
            </div>

            <div className={styles.content}>
                <div className={styles.iconWrapper}>
                    <AlertCircle className={styles.icon} aria-hidden="true" />
                </div>
                <h1 className={styles.heading}>
                    SOMETHING <span className={styles.highlight}>WENT WRONG</span>
                </h1>
                <p className={styles.subheading}>Phoenix Fitness – {branchName}, Bengaluru</p>
                <div className={styles.message}>
                    <p>We couldn&apos;t complete that action for Phoenix Fitness – {branchName}.</p>
                    <p>Please try again, or return home and our {branchName} team will be happy to help.</p>
                </div>
                <div className={styles.ctaWrapper}>
                    <button type="button" onClick={reset} className={styles.ctaButton}>
                        <RefreshCw size={20} />
                        <span>TRY AGAIN</span>
                    </button>
                    <Link href="/" className={styles.ctaButton}>
                        <Home size={20} />
                        <span>RETURN TO HOME</span>
                        <ArrowRight size={20} className={styles.arrow} />
                    </Link>
                </div>
            </div>
        </main>
    );
}

'use client';

import React, { useState, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useSearchParams } from 'next/navigation';
import useUTMSource from '@/app/hooks/useUTMSource';
import styles from './styles.module.css';

const formSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().trim().email({ message: "Enter a valid email address." }).max(254),
    phone: z.string().regex(/^[0-9]{10}$/, { message: "Phone number must be 10 digits." }),
    branch: z.enum(['Budegere Cross', 'Kannamangala', 'Nallurhalli', 'Yello Living (ITPL)', 'Hope Farm'], { message: "Please select a branch." }),
});

type FormData = z.infer<typeof formSchema>;

const UTM_KEYS = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'utm_id',
] as const;

function getUtmValue(key: (typeof UTM_KEYS)[number], fallback = '') {
    const queryValue = new URLSearchParams(window.location.search).get(key)?.trim();
    return queryValue || localStorage.getItem(key)?.trim() || fallback;
}

interface LeadFormProps {
    title?: string;
    showTitle?: boolean;
}

function LeadFormInner({ title = "Get your chance to start your free trial", showTitle = true }: LeadFormProps) {
    useUTMSource();

    const searchParams = useSearchParams();
    const plan = searchParams.get('plan');
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        try {
            setIsLoading(true);
            setSubmitError(null);

            const utmValues = Object.fromEntries(
                UTM_KEYS.map((key) => [
                    key,
                    getUtmValue(key, key === 'utm_source' ? 'website' : ''),
                ])
            );

            const payload = {
                name: data.name.trim(),
                email: data.email.trim(),
                mobile_number: `+91${data.phone}`,
                branch: data.branch,
                ...utmValues,
            };

            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            let result: { ok?: boolean; error?: string } | null = null;

            try {
                result = await response.json();
            } catch {
                // The status check below will surface a useful fallback message.
            }

            if (!response.ok || !result?.ok) {
                throw new Error(result?.error || "Registration failed. Please try again.");
            }

            window.location.assign("/thank-you");
        } catch (error) {
            console.error("Error submitting form:", error);
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : "There was an error submitting your form. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        e.stopPropagation();
        await handleSubmit(onSubmit)(e);
    };

    return (
        <div className={styles.formCard}>
            {showTitle && <h3 className={styles.formHeading}>{title}</h3>}
            {plan && (
                <div className={styles.planBadge}>
                    PLAN: <span className={styles.planName}>{plan.replace('-', ' ')}</span>
                </div>
            )}

            <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
                <div className={styles.inputGroup}>
                    <input
                        {...register("name")}
                        type="text"
                        placeholder="NAME"
                        className={styles.input}
                        disabled={isLoading}
                    />
                    {errors.name && (
                        <p className={styles.errorText}>{errors.name.message}</p>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <input
                        {...register("email")}
                        type="email"
                        placeholder="EMAIL"
                        autoComplete="email"
                        className={styles.input}
                        disabled={isLoading}
                    />
                    {errors.email && (
                        <p className={styles.errorText}>{errors.email.message}</p>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <input
                        {...register("phone")}
                        type="tel"
                        placeholder="PHONE"
                        className={styles.input}
                        disabled={isLoading}
                    />
                    {errors.phone && (
                        <p className={styles.errorText}>{errors.phone.message}</p>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.fieldLabel} htmlFor="lead-branch">PREFERRED BRANCH</label>
                    <select
                        id="lead-branch"
                        {...register("branch")}
                        className={styles.select}
                        defaultValue="Kannamangala"
                        disabled={isLoading}
                    >
                        <option value="Budegere Cross">Budegere Cross</option>
                        <option value="Kannamangala">Kannamangala</option>
                        <option value="Nallurhalli">Nallurhalli</option>
                        <option value="Yello Living (ITPL)">Yello Living (ITPL)</option>
                        <option value="Hope Farm">Hope Farm</option>
                    </select>
                    {errors.branch && <p className={styles.errorText}>{errors.branch.message}</p>}
                </div>

                <button
                    className={styles.submitButton}
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? 'SUBMITTING...' : 'CLAIM FREE TRIAL'}
                </button>

                {submitError && (
                    <p className={styles.errorText} role="alert">
                        {submitError}
                    </p>
                )}
            </form>
        </div>
    );
}

export default function LeadForm(props: LeadFormProps) {
    return (
        <Suspense fallback={null}>
            <LeadFormInner {...props} />
        </Suspense>
    );
}

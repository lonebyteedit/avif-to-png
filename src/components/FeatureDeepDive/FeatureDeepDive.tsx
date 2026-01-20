import { For } from 'solid-js';
import * as styles from './FeatureDeepDive.css';

interface Feature {
    title: string;
    description: string;
}

export interface FeatureDeepDiveTexts {
    title: string;
    subtitle: string;
    features: Feature[];
}

interface FeatureDeepDiveProps {
    texts: FeatureDeepDiveTexts;
}

export default function FeatureDeepDive(props: FeatureDeepDiveProps) {
    return (
        <div class={styles.wrapper}>
            <div class={styles.header}>
                <h2 class={styles.title}>{props.texts.title}</h2>
                <p class={styles.subtitle}>{props.texts.subtitle}</p>
            </div>
            <div class={styles.featureList}>
                <For each={props.texts.features}>{(feature, index) =>
                    <div class={styles.featureItem}>
                        <div class={styles.featureHeader}>
                            <div class={styles.badge}>{index() + 1}</div>
                            <h3 class={styles.featureTitle}>{feature.title}</h3>
                        </div>
                        <p class={styles.featureDescription}>{feature.description}</p>
                    </div>
                }</For>
            </div>
        </div>
    );
}

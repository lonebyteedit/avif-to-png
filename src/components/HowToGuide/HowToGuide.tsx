import { For } from 'solid-js';
import * as styles from './HowToGuide.css';
import UploadIcon from '~icons/fa6-solid/file-arrow-up';
import ConvertIcon from '~icons/fa6-solid/gears';
import DownloadIcon from '~icons/fa6-solid/file-arrow-down';

interface Step {
    title: string;
    description: string;
}

export interface HowToGuideTexts {
    title: string;
    subtitle: string;
    steps: Step[];
}

interface HowToGuideProps {
    texts: HowToGuideTexts;
}

const icons = [
    <UploadIcon />,
    <ConvertIcon />,
    <DownloadIcon />
];

export default function HowToGuide(props: HowToGuideProps) {
    return (
        <div class={styles.wrapper}>
            <h2 class={styles.title}>{props.texts.title}</h2>
            <p class={styles.subtitle}>{props.texts.subtitle}</p>
            <div class={styles.stepsContainer}>
                <For each={props.texts.steps}>{(step, index) =>
                    <div class={styles.stepCard}>
                        <div class={styles.stepIcon}>{icons[index()]}</div>
                        <div class={styles.stepHeader}>
                            <span class={styles.stepNumber}>{index() + 1}</span>
                            <h3 class={styles.stepTitle}>{step.title}</h3>
                        </div>
                        <p class={styles.stepDescription}>{step.description}</p>
                    </div>
                }</For>
            </div>
        </div>
    );
}

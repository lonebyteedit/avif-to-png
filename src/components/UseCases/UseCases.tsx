import { For } from 'solid-js';
import * as styles from './UseCases.css';
import CodeIcon from '~icons/fa6-solid/code';
import PenRulerIcon from '~icons/fa6-solid/pen-ruler';
import ShareNodesIcon from '~icons/fa6-solid/share-nodes';
import PrintIcon from '~icons/fa6-solid/print';

interface UseCase {
    title: string;
    content: string;
}

export interface UseCasesTexts {
    title: string;
    subtitle: string;
    cases: UseCase[];
}

interface UseCasesProps {
    texts: UseCasesTexts;
}

const icons = [
    <CodeIcon />,
    <PenRulerIcon />,
    <ShareNodesIcon />,
    <PrintIcon />
];

export default function UseCases(props: UseCasesProps) {
    return (
        <div class={styles.wrapper}>
            <div class={styles.header}>
                <h2 class={styles.title}>{props.texts.title}</h2>
                <p class={styles.subtitle}>{props.texts.subtitle}</p>
            </div>
            <div class={styles.grid}>
                <For each={props.texts.cases}>{(useCase, index) =>
                    <div class={styles.card}>
                        <div class={styles.cardIcon}>{icons[index()]}</div>
                        <h3 class={styles.cardTitle}>{useCase.title}</h3>
                        <p class={styles.cardContent}>{useCase.content}</p>
                    </div>
                }</For>
            </div>
        </div>
    );
}

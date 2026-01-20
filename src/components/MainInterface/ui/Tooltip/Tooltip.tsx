import { createSignal, createEffect, on, Show, type JSX } from 'solid-js';
import { Portal } from 'solid-js/web';
import * as styles from './Tooltip.css';

interface TooltipProps {
    text: JSX.Element;
    children: JSX.Element;
}

export default function Tooltip(props: TooltipProps) {
    const [isVisible, setIsVisible] = createSignal(false);
    const [position, setPosition] = createSignal({ top: -9999, left: -9999 });
    const [arrowPos, setArrowPos] = createSignal({ top: -9999, left: -9999 });
    let triggerRef: HTMLDivElement | undefined;
    let tooltipRef: HTMLDivElement | undefined;

    createEffect(on(isVisible, (visible) => {
        if (visible) {
            queueMicrotask(() => {
                if (!triggerRef || !tooltipRef) return;

                const triggerRect = triggerRef.getBoundingClientRect();
                const tooltipRect = tooltipRef.getBoundingClientRect();
                const viewportWidth = window.innerWidth;

                // Position tooltip centered above the trigger
                let left = triggerRect.left + (triggerRect.width / 2) - (tooltipRect.width / 2);
                const top = triggerRect.top + window.scrollY - tooltipRect.height - 10; // 10px gap

                // Adjust if it overflows the viewport
                if (left < 10) {
                    left = 10;
                } else if (left + tooltipRect.width > viewportWidth - 10) {
                    left = viewportWidth - tooltipRect.width - 10;
                }

                setPosition({ top, left: left + window.scrollX });
                setArrowPos({
                    top: triggerRect.top + window.scrollY - 10 - 5, // 10px gap, 5px is half of arrow height
                    left: triggerRect.left + window.scrollX + (triggerRect.width / 2) - 5, // 5px is half of arrow width
                });
            });
        }
    }));

    const showTooltip = () => setIsVisible(true);
    const hideTooltip = () => setIsVisible(false);

    return (
        <div
            ref={triggerRef}
            class={styles.tooltip_wrapper}
            onMouseEnter={showTooltip}
            onMouseLeave={hideTooltip}
        >
            {props.children}
            <Show when={isVisible()}>
                <Portal>
                    <div
                        ref={tooltipRef}
                        class={styles.tooltip_content}
                        style={{ top: `${position().top}px`, left: `${position().left}px` }}
                        role="tooltip"
                    >
                        {props.text}
                    </div>
                    <div class={styles.tooltip_arrow} style={{ top: `${arrowPos().top}px`, left: `${arrowPos().left}px` }}></div>
                </Portal>
            </Show>
        </div>
    );
}

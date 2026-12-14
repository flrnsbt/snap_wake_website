// iframe-bridge.ts
import { createRef } from 'react';
import { Lang } from './i18n';

export const APP_DEMO_URL = import.meta.env.VITE_DEMO_APP_URL;

const APP_ORIGIN = new URL(APP_DEMO_URL).origin;

const demoReadyMessage = 'snapwake:ready';


export const iframeRef = createRef<HTMLIFrameElement>();

export function postMessage<T>(message: T): void {
    if (APP_DEMO_URL) {
        iframeRef.current?.contentWindow?.postMessage(
            message,
            APP_ORIGIN,
        );
    }
}

type DemoAppReadyListener = (ready: boolean) => void;
type Destructor = () => void;

let _demoAppReady: boolean | undefined;
let _demoAppReadyListener: DemoAppReadyListener | undefined;
let _stopListeningFunction: Function | undefined;

export function demoAppReady(): boolean { return _demoAppReady ?? false };

function listenToMessages(): Destructor {
    const onMessage = (event: MessageEvent) => {
        if (isMessageFromIframe(event)) {
            if (event.data?.type === demoReadyMessage) {
                _demoAppReady = true;
                _demoAppReadyListener?.(_demoAppReady);
            }
        }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
}

export function listenDemoAppReady(listener: DemoAppReadyListener): void | Destructor {
    if(!APP_DEMO_URL){
        return;
    }
    if (_demoAppReady) {
        listener(true);
    }
    if (_demoAppReadyListener) {
        _stopListeningFunction!();
    }
    _demoAppReadyListener = listener;
    return _stopListeningFunction = listenToMessages();

}

export function updateDemoAppLocale(lang: Lang): void {
    return postMessage({
        'type': 'snapwake:set-locale',
        'languageCode': lang
    });
}

export function isMessageFromIframe(event: MessageEvent): boolean {
    return (
        event.origin === APP_ORIGIN &&
        event.source === iframeRef.current?.contentWindow
    );
}
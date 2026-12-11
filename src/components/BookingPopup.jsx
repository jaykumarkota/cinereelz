import React, { useEffect, useRef, useState } from 'react';
import '../styles/BookingPopup.css';
import config from '../config/siteConfig';

const BOOKING_POPUP_STORAGE_KEY = 'cinereelz-booking-popup-seen';

const BookingPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);

    const dismissPopup = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        let showTimer;
        try {
            if (!window.localStorage.getItem(BOOKING_POPUP_STORAGE_KEY)) {
                showTimer = window.setTimeout(() => {
                    try { window.localStorage.setItem(BOOKING_POPUP_STORAGE_KEY, 'true'); } catch { /* Storage is optional. */ }
                    setIsOpen(true);
                }, 20000);
            }
        } catch {
            // The booking button still works when browser storage is unavailable.
        }
        const openPopup = () => {
            window.clearTimeout(showTimer);
            try { window.localStorage.setItem(BOOKING_POPUP_STORAGE_KEY, 'true'); } catch { /* Storage is optional. */ }
            setIsOpen(true);
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                dismissPopup();
            }
        };

        window.addEventListener('cinereelz:open-booking', openPopup);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.clearTimeout(showTimer);
            window.removeEventListener('cinereelz:open-booking', openPopup);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return undefined;
        const previousFocus = document.activeElement;
        const dialog = dialogRef.current;
        const closeButton = dialog?.querySelector('.booking-popup-close');
        closeButton?.focus();
        const keepFocusInDialog = (event) => {
            if (event.key !== 'Tab' || !dialog) return;
            const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled])')];
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', keepFocusInDialog);
        return () => {
            document.removeEventListener('keydown', keepFocusInDialog);
            if (previousFocus instanceof HTMLElement) previousFocus.focus();
        };
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }

    return (
        <div className="booking-popup-backdrop" role="presentation" data-lenis-prevent onClick={dismissPopup}>
            <section
                ref={dialogRef}
                className="booking-popup"
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-popup-title"
                onClick={(event) => event.stopPropagation()}
            >
                <button className="booking-popup-close" type="button" onClick={dismissPopup} aria-label="Close booking popup">
                    <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>

                <div className="booking-popup-icon" aria-hidden="true">
                    <i className="fa-solid fa-video"></i>
                </div>
                <p className="booking-popup-eyebrow">CineReelz Express</p>
                <h2 id="booking-popup-title">Ready for your next <span>reel?</span></h2>
                <p className="booking-popup-copy">
                    Book your shoot in a few taps and get a cinematic, social-ready reel delivered fast.
                </p>

                <div className="booking-popup-points">
                    <span><i className="fa-solid fa-bolt" aria-hidden="true"></i> Fast delivery</span>
                    <span><i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Cinematic edit</span>
                </div>

                <a
                    href={config.whatsapp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="booking-popup-action"
                    onClick={dismissPopup}
                >
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                    Book a Reel Shoot
                </a>
                <button type="button" className="booking-popup-dismiss" onClick={dismissPopup}>
                    Maybe later
                </button>
            </section>
        </div>
    );
};

export default BookingPopup;

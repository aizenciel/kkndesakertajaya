import React from 'react';

interface MapEmbedProps {
    src?: string;
    title?: string;
    className?: string;
}

export default function MapEmbed({
    src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15843.868772986345!2d106.914742!3d-6.892484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e684814d4203673%3A0x67396102604859a0!2sKertajaya%2C%20Sukabumi%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
    title = "Lokasi Desa",
    className = ""
}: MapEmbedProps) {
    return (
        <div className={`relative w-full h-full min-h-[300px] overflow-hidden rounded-2xl bg-gray-100 ${className}`}>
            <iframe
                src={src}
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={title}
            />
        </div>
    );
}

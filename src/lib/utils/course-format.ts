export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

export function formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

export function formatTimeRange(startDate: string, endDate: string): string {
    return `${formatTime(startDate)} - ${formatTime(endDate)}`;
}

export function formatDateRange(startDate: string, endDate: string): string {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start.toDateString() === end.toDateString()) {
        return formatDate(startDate);
    }

    const startFormatted = start.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });
    const endFormatted = end.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    return `${startFormatted} - ${endFormatted}`;
}

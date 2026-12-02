const fmt = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Johannesburg" })
const fmtTime = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Johannesburg" })
export const formatDate = (iso: string) => fmt.format(new Date(iso))
export const formatDateTime = (iso: string) => fmtTime.format(new Date(iso))

import { AlertCircle, CheckCircle, Clock, Package, Search, Ship, Truck } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'
import './OrderTracking.css'

interface OrderData {
    id: string
    reference_number: string
    customer_name: string
    customer_phone: string
    car_brand: string
    car_model: string
    status: string
    created_at: string
}

interface TrackingStep {
    status: string
    label: string
    icon: typeof Package
    completed: boolean
    current: boolean
}

const copy = {
    ar: {
        tag: 'تتبع الطلب', title: 'تتبع حالة طلبك', lead: 'أدخل رقم المرجع للاطلاع على حالة طلبك',
        placeholder: 'رقم المرجع (مثال: WA-2026-ABC123)', searching: 'جاري البحث...', search: 'بحث',
        notFound: 'لم نتمكن من العثور على طلب بهذا الرقم. تأكد من صحة رقم المرجع.', failed: 'حدث خطأ أثناء البحث. يرجى المحاولة مرة أخرى.',
        info: 'معلومات الطلب', ref: 'رقم المرجع', name: 'الاسم', car: 'السيارة', date: 'تاريخ الطلب', current: 'الحالة الحالية',
        steps: 'مراحل الطلب', question: 'هل لديك استفسار؟', contact: 'تواصل معنا',
        waText: (r: string) => `مرحباً، لدي سؤال حول طلبي رقم ${r}`,
        emptyTitle: 'أدخل رقم المرجع للبحث', emptyText: 'ستجد رقم المرجع في رسالة التأكيد التي استلمتها عند تقديم الطلب',
        locale: 'ar-DZ',
        status: { pending: 'في الانتظار', confirmed: 'مؤكد', purchased: 'تم الشراء', shipped: 'تم الشحن', customs: 'في الجمارك', ready: 'جاهز للاستلام', delivered: 'تم التسليم' } as Record<string, string>,
    },
    fr: {
        tag: 'Suivi de commande', title: 'Suivez votre commande', lead: 'Entrez votre numéro de référence pour voir où en est votre commande',
        placeholder: 'Numéro de référence (ex. WA-2026-ABC123)', searching: 'Recherche…', search: 'Rechercher',
        notFound: 'Aucune commande trouvée avec ce numéro. Vérifiez la référence.', failed: 'Une erreur est survenue. Réessayez.',
        info: 'Votre commande', ref: 'Référence', name: 'Nom', car: 'Voiture', date: 'Date de commande', current: 'Statut actuel',
        steps: 'Étapes de la commande', question: 'Une question ?', contact: 'Nous contacter',
        waText: (r: string) => `Bonjour, j'ai une question sur ma commande ${r}`,
        emptyTitle: 'Entrez votre référence', emptyText: 'Votre numéro de référence se trouve dans le message de confirmation reçu lors de la commande',
        locale: 'fr-DZ',
        status: { pending: 'En attente', confirmed: 'Confirmée', purchased: 'Achetée', shipped: 'Expédiée', customs: 'En douane', ready: 'Prête à récupérer', delivered: 'Livrée' } as Record<string, string>,
    },
}

export default function OrderTracking() {
    const { language } = useLanguage()
    const tx = copy[language]
    const [referenceNumber, setReferenceNumber] = useState('')
    const [order, setOrder] = useState<OrderData | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const statusMap: Record<string, { label: string; color: string }> = {
        pending: { label: tx.status.pending, color: '#f59e0b' },
        confirmed: { label: tx.status.confirmed, color: '#3b82f6' },
        purchased: { label: tx.status.purchased, color: '#8b5cf6' },
        shipped: { label: tx.status.shipped, color: '#06b6d4' },
        customs: { label: tx.status.customs, color: '#f97316' },
        ready: { label: tx.status.ready, color: '#10b981' },
        delivered: { label: tx.status.delivered, color: '#22c55e' }
    }

    const getTrackingSteps = (currentStatus: string): TrackingStep[] => {
        const allStatuses = ['pending', 'confirmed', 'purchased', 'shipped', 'customs', 'ready', 'delivered']
        const currentIndex = allStatuses.indexOf(currentStatus)

        return [
            { status: 'pending', label: tx.status.pending, icon: Clock, completed: currentIndex > 0, current: currentStatus === 'pending' },
            { status: 'confirmed', label: tx.status.confirmed, icon: CheckCircle, completed: currentIndex > 1, current: currentStatus === 'confirmed' },
            { status: 'purchased', label: tx.status.purchased, icon: Package, completed: currentIndex > 2, current: currentStatus === 'purchased' },
            { status: 'shipped', label: tx.status.shipped, icon: Ship, completed: currentIndex > 3, current: currentStatus === 'shipped' },
            { status: 'customs', label: tx.status.customs, icon: AlertCircle, completed: currentIndex > 4, current: currentStatus === 'customs' },
            { status: 'ready', label: tx.status.ready, icon: Truck, completed: currentIndex > 5, current: currentStatus === 'ready' },
            { status: 'delivered', label: tx.status.delivered, icon: CheckCircle, completed: currentStatus === 'delivered', current: currentStatus === 'delivered' }
        ]
    }

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!referenceNumber.trim()) return

        setLoading(true)
        setError('')
        setOrder(null)

        try {
            // Safe lookup: returns only this order's status fields (track_order function).
            // Falls back to the direct query until that function is installed.
            const ref = referenceNumber.trim().toUpperCase()
            const rpc = await supabase.rpc('track_order', { ref })
            let data = Array.isArray(rpc.data) ? rpc.data[0] ?? null : null
            let fetchError = rpc.error && rpc.error.code !== 'PGRST202' ? rpc.error : null
            if (rpc.error?.code === 'PGRST202') {
                const direct = await supabase.from('orders').select('reference_number, status, car_brand, car_model, customer_name, created_at').eq('reference_number', ref).single()
                data = direct.data
                fetchError = direct.error
            }

            if (fetchError || !data) {
                setError(tx.notFound)
            } else {
                setOrder(data)
            }
        } catch {
            setError(tx.failed)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="tracking-page">
            {/* Hero */}
            <section className="tracking-hero">
                <div className="tracking-hero-bg"></div>
                <div className="container">
                    <div className="tracking-hero-content">
                        <span className="section-tag">{tx.tag}</span>
                        <h1>{tx.title}</h1>
                        <p>{tx.lead}</p>
                    </div>
                </div>
            </section>

            {/* Search Section */}
            <section className="tracking-search section">
                <div className="container">
                    <form onSubmit={handleSearch} className="search-form">
                        <div className="search-input-wrapper">
                            <Search size={24} />
                            <input
                                type="text"
                                placeholder={tx.placeholder}
                                value={referenceNumber}
                                onChange={e => setReferenceNumber(e.target.value)}
                                className="tracking-input"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                            {loading ? tx.searching : tx.search}
                        </button>
                    </form>

                    {error && (
                        <div className="tracking-error">
                            <AlertCircle size={20} />
                            {error}
                        </div>
                    )}
                </div>
            </section>

            {/* Results */}
            {order && (
                <section className="tracking-results section">
                    <div className="container">
                        <div className="results-grid">
                            {/* Order Info */}
                            <div className="order-info-card card">
                                <h3>{tx.info}</h3>
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span>{tx.ref}</span>
                                        <strong>{order.reference_number}</strong>
                                    </div>
                                    <div className="info-item">
                                        <span>{tx.name}</span>
                                        <strong>{order.customer_name}</strong>
                                    </div>
                                    <div className="info-item">
                                        <span>{tx.car}</span>
                                        <strong>{order.car_brand} {order.car_model}</strong>
                                    </div>
                                    <div className="info-item">
                                        <span>{tx.date}</span>
                                        <strong>{new Date(order.created_at).toLocaleDateString(tx.locale)}</strong>
                                    </div>
                                </div>
                                <div className="current-status">
                                    <span>{tx.current}</span>
                                    <div
                                        className="status-badge"
                                        style={{ background: statusMap[order.status]?.color || '#6b7280' }}
                                    >
                                        {statusMap[order.status]?.label || order.status}
                                    </div>
                                </div>
                            </div>

                            {/* Progress Timeline */}
                            <div className="progress-card card">
                                <h3>{tx.steps}</h3>
                                <div className="tracking-timeline">
                                    {getTrackingSteps(order.status).map((step, index) => (
                                        <div
                                            key={index}
                                            className={`timeline-item ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}
                                        >
                                            <div className="timeline-marker">
                                                <step.icon size={20} />
                                            </div>
                                            <div className="timeline-label">{step.label}</div>
                                            {index < 6 && <div className="timeline-line"></div>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact CTA */}
                        <div className="tracking-cta">
                            <p>{tx.question}</p>
                            <a
                                href={`https://wa.me/213557060478?text=${encodeURIComponent(tx.waText(order.reference_number))}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                {tx.contact}
                            </a>
                        </div>
                    </div>
                </section>
            )}

            {/* No Search Yet */}
            {!order && !error && (
                <section className="tracking-placeholder section">
                    <div className="container">
                        <div className="placeholder-content">
                            <Package size={64} />
                            <h3>{tx.emptyTitle}</h3>
                            <p>{tx.emptyText}</p>
                        </div>
                    </div>
                </section>
            )}
        </div>
    )
}

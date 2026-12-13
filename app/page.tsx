'use client'

import { useState, useEffect } from 'react'
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock3,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react'
import BrandLogo from '@/components/BrandLogo'

export const BUSINESS_INFO = {
  brand: 'Fitness Zone Rajshahi',
  tagline: 'Premier Dual-Branch Gym in Rajshahi',
  dualBranchBenefit:
    'A customer who takes admission at either branch can work out at BOTH Fitness Zone branches.',
  steamBathHighlight:
    'Fitness Zone Rajshahi offers free steam bath facilities at both branches. It is the only gym in Rajshahi offering free steam bath facilities.',
  monthlyRenewalPolicy:
    'After any membership package expires, the monthly renewal fee is BDT 1,000.',
}

export const BRANCHES = [
  {
    id: 'new-market',
    code: '01',
    name: 'New Market Branch',
    shortName: 'New Market',
    address:
      '3rd Floor, Bangali Bhoj Building, beside Nadia Furniture, next to P.G. Tower and Theme Omar Plaza, New Market, Rajshahi, Bangladesh.',
    landmarks: 'Beside Nadia Furniture, next to P.G. Tower & Theme Omar Plaza',
    floor: '3rd Floor, Bangali Bhoj Building',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Fitness+Zone+Bangali+Bhoj+Building+New+Market+Rajshahi',
    features: [
      'Dual-branch access included with every admission',
      'Complimentary steam bath chamber',
      'Dedicated female-only workout hours',
      'Full strength & cardiovascular zone',
    ],
  },
  {
    id: 'bhadra',
    code: '02',
    name: 'Bhadra Branch',
    shortName: 'Bhadra More',
    address:
      'Ismail Heights Building (Tasty Treat), Bhadra More, Rajshahi, Bangladesh.',
    landmarks: 'Ismail Heights Building (Tasty Treat), Bhadra More',
    floor: 'Ismail Heights Building',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Fitness+Zone+Ismail+Heights+Tasty+Treat+Bhadra+More+Rajshahi',
    features: [
      'Dual-branch access included with every admission',
      'Complimentary steam bath chamber',
      'Dedicated female-only workout hours',
      'Advanced conditioning & weight room',
    ],
  },
]

export const MEMBERSHIP_PACKAGES = [
  {
    id: '1-month',
    name: '1-Month Membership',
    duration: '1 Month',
    totalPrice: 'BDT 3,200',
    priceNumber: 3200,
    featured: false,
    tag: 'Starter Plan',
    description: 'Ideal starting plan for individuals building routine.',
    breakdown: [
      { label: 'Admission Fee', amount: 'BDT 2,000' },
      { label: 'Monthly Membership Fee', amount: 'BDT 1,000' },
      { label: 'Membership Card Fee', amount: 'BDT 200' },
    ],
    features: [
      'Access to BOTH New Market & Bhadra branches',
      'Free steam bath facilities at both locations',
      'Access during Combined & Female-only hours',
      'Member discount card for 8 local merchant partners',
    ],
  },
  {
    id: '3-month',
    name: '3-Month Membership',
    duration: '3 Months',
    totalPrice: 'BDT 4,200',
    priceNumber: 4200,
    featured: false,
    tag: 'Quarterly Cycle',
    description: 'Reduced admission fee for a focused 90-day progress cycle.',
    breakdown: [
      { label: 'Admission Fee', amount: 'BDT 1,000' },
      { label: 'Membership Fee (3 Months)', amount: 'BDT 3,000' },
      { label: 'Membership Card Fee', amount: 'BDT 200' },
    ],
    features: [
      'Access to BOTH New Market & Bhadra branches',
      'Free steam bath facilities at both locations',
      'Admission fee discounted to BDT 1,000',
      'Member discount card for 8 local merchant partners',
    ],
  },
  {
    id: '6-month',
    name: '6-Month Membership',
    duration: '6 Months',
    totalPrice: 'BDT 6,500',
    priceNumber: 6500,
    featured: true,
    tag: 'Most Popular',
    description: 'Exceptional value with admission reduced to just BDT 300.',
    breakdown: [
      { label: 'Admission Fee', amount: 'BDT 300' },
      { label: 'Membership Fee (6 Months)', amount: 'BDT 6,000' },
      { label: 'Membership Card Fee', amount: 'BDT 200' },
    ],
    features: [
      'Access to BOTH New Market & Bhadra branches',
      'Free steam bath facilities at both locations',
      'Lowest admission fee at only BDT 300',
      'Member discount card for 8 local merchant partners',
      'Renewal at BDT 1,000/month after completion',
    ],
  },
  {
    id: '12-month',
    name: '12-Month Membership',
    duration: '12 Months (1 Year)',
    totalPrice: 'BDT 11,000',
    priceNumber: 11000,
    featured: false,
    tag: 'Annual Value',
    description: 'Full year of unrestricted fitness and recovery privileges.',
    breakdown: null,
    features: [
      'Access to BOTH New Market & Bhadra branches',
      'Free steam bath facilities at both locations',
      'Comprehensive 365-day access pass',
      'Member discount card for 8 local merchant partners',
    ],
  },
  {
    id: 'lifetime',
    name: 'Lifetime Membership',
    duration: 'Lifetime Access',
    totalPrice: 'BDT 50,000',
    priceNumber: 50000,
    featured: false,
    tag: 'Permanent Tier',
    description: 'Permanent admission and lifetime membership privileges.',
    breakdown: null,
    features: [
      'Permanent lifetime access to BOTH branches',
      'Unlimited free steam bath facilities',
      'No monthly renewal fees ever',
      'Lifetime partner discount card privileges',
    ],
  },
]

export const SCHEDULES = {
  'new-market': {
    branchName: 'New Market Branch',
    location: '3rd Floor, Bangali Bhoj Building, New Market',
    combined: [
      { period: 'Morning Session', time: '8:30 AM – 12:30 PM' },
      { period: 'Evening Session', time: '5:00 PM – 11:30 PM' },
    ],
    femaleOnly: [
      { period: 'Morning Session', time: '6:00 AM – 8:30 AM' },
      { period: 'Afternoon Session', time: '12:30 PM – 5:00 PM' },
    ],
  },
  bhadra: {
    branchName: 'Bhadra Branch',
    location: 'Ismail Heights Building (Tasty Treat), Bhadra More',
    combined: [
      { period: 'Morning Session', time: '6:00 AM – 11:00 AM' },
      { period: 'Evening Session', time: '5:00 PM – 11:30 PM' },
    ],
    femaleOnly: [
      { period: 'Dedicated Daytime Slot', time: '11:00 AM – 5:00 PM' },
    ],
  },
}

export const DISCOUNT_PARTNERS = [
  {
    name: 'Kazi Castle',
    discount: '10–50% off',
    category: 'Dining & Hospitality',
  },
  {
    name: 'Aurora — All Branches',
    discount: '15% off',
    category: 'Lifestyle & Retail',
  },
  {
    name: 'Ibn Sina',
    discount: '35% off',
    category: 'Healthcare & Diagnostics',
  },
  {
    name: 'Fleet Buy',
    discount: '5–10% off',
    category: 'Shopping & Retail',
  },
  {
    name: 'Adi International Hotel & Restaurant',
    discount: '15% off',
    category: 'Hotel & Dining',
  },
  {
    name: 'Usha Silk',
    discount: '20% off',
    category: 'Traditional & Silk Wear',
  },
  {
    name: 'Gleams',
    discount: '10% off',
    category: 'Fashion & Apparel',
  },
  {
    name: 'Samiul Khan Makeover',
    discount: '10% off',
    category: 'Grooming & Salon',
  },
]

export const FAQS = [
  {
    question: 'Can I work out at both branches with one membership?',
    answer:
      'Yes, absolutely. A customer who takes admission at either the New Market branch or the Bhadra branch can work out at BOTH Fitness Zone branches across Rajshahi with no additional admission fee.',
  },
  {
    question: 'Is the steam bath facility really free?',
    answer:
      'Yes. Fitness Zone Rajshahi offers free steam bath facilities at both branches. Fitness Zone is the only gym in Rajshahi providing complimentary steam bath facilities to its members.',
  },
  {
    question: 'What is the monthly renewal policy after my package expires?',
    answer:
      'After any membership package expires (1-month, 3-month, 6-month, or 12-month), the ongoing monthly renewal fee is BDT 1,000.',
  },
  {
    question: 'Are there separate workout hours for female members?',
    answer:
      'Yes, both branches have dedicated female-only hours. At New Market: 6:00 AM – 8:30 AM and 12:30 PM – 5:00 PM. At Bhadra: 11:00 AM – 5:00 PM. During these slots, access is exclusively for female members.',
  },
  {
    question: 'How do I claim discounts at the partner businesses?',
    answer:
      'Show your active Fitness Zone Rajshahi membership card at any of our 8 participating partner businesses (Kazi Castle, Aurora, Ibn Sina, Fleet Buy, Adi International Hotel & Restaurant, Usha Silk, Gleams, Samiul Khan Makeover) to receive discounts ranging from 5% up to 50%.',
  },
]

export default function Page() {
  const [activeBranchSchedule, setActiveBranchSchedule] = useState<'all' | 'new-market' | 'bhadra'>('all')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('6-month')
  const [selectedBranch, setSelectedBranch] = useState('new-market')
  const [sessionPreference, setSessionPreference] = useState<'combined' | 'female-only'>('combined')
  const [admissionFormSubmitted, setAdmissionFormSubmitted] = useState(false)
  const [applicantName, setApplicantName] = useState('')
  const [applicantPhone, setApplicantPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [admissionReceipt, setAdmissionReceipt] = useState<{ id: string; submittedAt: string } | null>(null)

  const handleOpenAdmission = (planId?: string, branchId?: string) => {
    if (planId) setSelectedPlan(planId)
    if (branchId) setSelectedBranch(branchId)
    setAdmissionFormSubmitted(false)
    setSubmitError(null)
    setIsModalOpen(true)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    const cleanPhone = applicantPhone.replace(/[\s\-()]/g, '')
    if (!applicantName.trim() || applicantName.trim().length < 2) {
      setSubmitError('Please enter your full name (minimum 2 characters).')
      return
    }

    if (!cleanPhone || cleanPhone.length < 9 || !/^\+?[0-9]{9,16}$/.test(cleanPhone)) {
      setSubmitError('Please enter a valid phone number (e.g. 017XXXXXXXX).')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: applicantName.trim(),
          phone: cleanPhone,
          planId: selectedPlan,
          branchId: selectedBranch,
          sessionPreference,
        }),
      })

      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Unable to record admission request. Please try again.')
      }

      setAdmissionReceipt({
        id: data.admissionId || `FZ-${Date.now().toString().slice(-6)}`,
        submittedAt: data.submittedAt || new Date().toISOString(),
      })

      try {
        localStorage.setItem(
          'fz_admission_record',
          JSON.stringify({
            id: data.admissionId,
            name: applicantName.trim(),
            phone: cleanPhone,
            planId: selectedPlan,
            branchId: selectedBranch,
            sessionPreference,
            submittedAt: new Date().toISOString(),
          })
        )
      } catch {
        // Safe fallback if localStorage is unavailable
      }

      setAdmissionFormSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'An error occurred during submission.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetAdmissionForm = () => {
    setAdmissionFormSubmitted(false)
    setSubmitError(null)
    setAdmissionReceipt(null)
  }

  const currentPlanObj = MEMBERSHIP_PACKAGES.find((p) => p.id === selectedPlan) || MEMBERSHIP_PACKAGES[2]
  const currentBranchObj = BRANCHES.find((b) => b.id === selectedBranch) || BRANCHES[0]

  return (
    <main className="site-shell">
      {/* TOP NAVIGATION (3-ZONE CONTRACT) */}
      <header className="site-header">
        <div className="container nav">
          <BrandLogo variant="header" />

          <nav className={`nav-links ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
            <a className="nav-link-item" href="#branches" onClick={() => setMobileMenuOpen(false)}>
              Branches
            </a>
            <a className="nav-link-item" href="#pricing" onClick={() => setMobileMenuOpen(false)}>
              Memberships
            </a>
            <a className="nav-link-item" href="#schedule" onClick={() => setMobileMenuOpen(false)}>
              Schedule
            </a>
            <a className="nav-link-item" href="#benefits" onClick={() => setMobileMenuOpen(false)}>
              Steam &amp; Perks
            </a>
            <a className="nav-link-item" href="#faq" onClick={() => setMobileMenuOpen(false)}>
              FAQ
            </a>
          </nav>

          <div className="header-cta-wrap">
            <button
              type="button"
              className="btn-primary btn-primary-sm"
              onClick={() => {
                setMobileMenuOpen(false)
                handleOpenAdmission('6-month', 'new-market')
              }}
            >
              Take Admission <ArrowUpRight size={15} />
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH ATHLETE PHOTOGRAPHY */}
      <section className="hero" id="top">
        <div className="hero-media-wrap">
          <img
            src="/images/hero-gym-boy.jpg"
            alt="Athlete training with a barbell inside Fitness Zone Rajshahi"
            referrerPolicy="no-referrer"
            className="hero-media-img"
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-inner">
          <div className="hero-text-col">
            <div className="hero-kicker">
              <span className="hero-kicker-accent">Rajshahi, Bangladesh</span>
              <span aria-hidden="true">·</span>
              <span>New Market &amp; Bhadra More</span>
            </div>

            <h1 className="hero-title">
              Strength<br />
              Redefined<span className="hero-title-accent">.</span>
            </h1>

            <p className="hero-copy">
              Rajshahi&apos;s premier strength and conditioning club. Enroll at either New Market or Bhadra
              and train freely across <strong>both branches</strong>, with complimentary steam bath
              recovery and dedicated female-only workout hours.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => handleOpenAdmission('6-month', 'new-market')}
              >
                Take Admission <ArrowUpRight size={16} />
              </button>
              <a className="btn-secondary-light" href="#schedule">
                View Schedules <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-proof-bar">
          <div className="container hero-proof-grid">
            <div className="hero-proof-cell">
              <div className="hero-proof-label">01 / Dual-Branch Access</div>
              <div className="hero-proof-value">1 Admission, 2 Locations</div>
              <div className="hero-proof-sub">Train at both New Market &amp; Bhadra branches</div>
            </div>
            <div className="hero-proof-cell">
              <div className="hero-proof-label">02 / Recovery Exclusive</div>
              <div className="hero-proof-value">Free Steam Bath</div>
              <div className="hero-proof-sub">Only gym in Rajshahi offering complimentary steam</div>
            </div>
            <div className="hero-proof-cell">
              <div className="hero-proof-label">03 / Dedicated Privacy</div>
              <div className="hero-proof-value">Female-Only Hours</div>
              <div className="hero-proof-sub">Exclusive daytime &amp; morning sessions at both clubs</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: DUAL-BRANCH FACILITY & LOCATIONS */}
      <section className="section-band container" id="branches">
        <div className="section-header-grid">
          <div>
            <div className="section-index">01. Facilities in Rajshahi</div>
            <h2 className="section-title">Two Strategic Branches.</h2>
          </div>
          <p className="section-lead">
            {BUSINESS_INFO.dualBranchBenefit} Both locations feature calibrated free weights,
            cardio lines, private locker rooms, and steam recovery chambers.
          </p>
        </div>

        <div className="facility-showcase-grid">
          <div className="facility-photo-frame">
            <img
              src="/images/gym-strength-floor.jpg"
              alt="Strength training floor with power racks and dumbbells at Fitness Zone Rajshahi"
              referrerPolicy="no-referrer"
              className="facility-photo-img"
            />
            <div className="facility-photo-caption">
              Calibrated plates, squat racks, and dedicated conditioning zones across both Rajshahi locations.
            </div>
          </div>

          <div className="dual-privilege-panel">
            <div>
              <div className="dual-privilege-kicker">Member Privilege</div>
              <h3 className="dual-privilege-title">One Card. Both Clubs.</h3>
              <p className="dual-privilege-copy">
                Whether your day takes you near New Market for work and shopping or toward Bhadra More
                on your commute, your active Fitness Zone membership unlocks full access at both venues
                with zero transfer fees.
              </p>
              <button
                type="button"
                className="btn-secondary-light"
                onClick={() => handleOpenAdmission('6-month', 'new-market')}
              >
                Claim Dual-Branch Access <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="dual-privilege-list">
              <div>
                <div className="dual-mini-title">New Market</div>
                <div className="dual-mini-desc">3rd Floor, Bangali Bhoj Building</div>
              </div>
              <div>
                <div className="dual-mini-title">Bhadra More</div>
                <div className="dual-mini-desc">Ismail Heights Building (Tasty Treat)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="branch-grid">
          {BRANCHES.map((branch) => (
            <article className="branch-card" key={branch.id}>
              <div>
                <div className="branch-meta">
                  <span className="branch-meta-code">{branch.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{branch.name}</span>
                </div>
                <h3 className="branch-title">{branch.shortName}</h3>
                <p className="branch-address">{branch.address}</p>

                <ul className="branch-perks">
                  {branch.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={16} /> <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="branch-actions">
                <button
                  type="button"
                  className="btn-primary btn-primary-sm"
                  onClick={() => handleOpenAdmission('6-month', branch.id)}
                >
                  Join at {branch.shortName} <ArrowUpRight size={15} />
                </button>
                <button
                  type="button"
                  className="btn-secondary-dark"
                  onClick={() => {
                    setActiveBranchSchedule(branch.id as 'new-market' | 'bhadra')
                    const el = document.getElementById('schedule')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  View Schedule
                </button>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-dark"
                >
                  Directions <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 02: MEMBERSHIP PACKAGES & PRICING */}
      <section className="section-band section-band-bordered container" id="pricing">
        <div className="section-header-grid">
          <div>
            <div className="section-index">02. Admission &amp; Plans</div>
            <h2 className="section-title">Transparent Pricing.</h2>
          </div>
          <div>
            <p className="section-lead">
              All rates are in BDT with zero hidden fees. Every membership grants full workout access at
              both New Market and Bhadra, free steam bath facilities, and partner discounts.
            </p>
            <a className="text-link-inline" href="#schedule">
              Review branch timings before joining <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* 1-Month, 3-Month, 6-Month with exact verified breakdowns */}
        <div className="pricing-grid">
          {MEMBERSHIP_PACKAGES.slice(0, 3).map((pkg) => (
            <div className={`pricing-card ${pkg.featured ? 'featured' : ''}`} key={pkg.id}>
              <div>
                <div className="plan-kicker">
                  <span>{pkg.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span className={pkg.featured ? 'plan-kicker-highlight' : ''}>{pkg.tag}</span>
                </div>
                <h3 className="plan-name">{pkg.name}</h3>
                <p className="plan-desc">{pkg.description}</p>

                <div className="plan-price-block">
                  <div className="plan-price-label">Total Package Price</div>
                  <div className="plan-price">{pkg.totalPrice}</div>
                </div>

                {pkg.breakdown && (
                  <div className="breakdown-box">
                    <div className="breakdown-heading">Exact Fee Breakdown</div>
                    {pkg.breakdown.map((item, idx) => (
                      <div className="breakdown-row" key={idx}>
                        <span>{item.label}</span>
                        <strong>{item.amount}</strong>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="plan-features">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={15} /> <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={pkg.featured ? 'btn-primary' : 'btn-secondary-dark'}
                style={{ width: '100%' }}
                onClick={() => handleOpenAdmission(pkg.id)}
              >
                Choose {pkg.duration} ({pkg.totalPrice}) <ArrowUpRight size={15} />
              </button>
            </div>
          ))}
        </div>

        {/* 12-Month & Lifetime tiers */}
        <div className="pricing-grid-extended">
          {MEMBERSHIP_PACKAGES.slice(3).map((pkg) => (
            <div className="pricing-card" key={pkg.id}>
              <div>
                <div className="plan-kicker">
                  <span>{pkg.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pkg.tag}</span>
                </div>
                <h3 className="plan-name">{pkg.name}</h3>
                <p className="plan-desc">{pkg.description}</p>

                <div className="plan-price-block">
                  <div className="plan-price-label">Total Package Price</div>
                  <div className="plan-price">{pkg.totalPrice}</div>
                </div>

                <ul className="plan-features">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={15} /> <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="btn-secondary-dark"
                style={{ width: '100%' }}
                onClick={() => handleOpenAdmission(pkg.id)}
              >
                Choose {pkg.name} ({pkg.totalPrice}) <ArrowUpRight size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className="renewal-notice-box">
          <div>
            <h4>Monthly Renewal Policy</h4>
            <p>{BUSINESS_INFO.monthlyRenewalPolicy}</p>
          </div>
          <div className="renewal-rate">Renewal Fee: BDT 1,000 / Month</div>
        </div>
      </section>

      {/* SECTION 03: WORKOUT SCHEDULES */}
      <section className="section-band section-band-bordered container" id="schedule">
        <div className="section-header-grid">
          <div>
            <div className="section-index">03. Hours of Operation</div>
            <h2 className="section-title">Workout Schedules.</h2>
          </div>
          <p className="section-lead">
            Separated by branch and access type. Female members enjoy dedicated private hours at both
            locations alongside flexible combined training blocks.
          </p>
        </div>

        {/* Segmented Filter Control (no Sparkles icon) */}
        <div className="schedule-tabs-wrap" role="tablist" aria-label="Workout Schedule by Branch">
          <button
            type="button"
            role="tab"
            aria-selected={activeBranchSchedule === 'all'}
            className={`branch-tab-btn ${activeBranchSchedule === 'all' ? 'active' : ''}`}
            onClick={() => setActiveBranchSchedule('all')}
          >
            All Branches
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeBranchSchedule === 'new-market'}
            className={`branch-tab-btn ${activeBranchSchedule === 'new-market' ? 'active' : ''}`}
            onClick={() => setActiveBranchSchedule('new-market')}
          >
            New Market Branch
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeBranchSchedule === 'bhadra'}
            className={`branch-tab-btn ${activeBranchSchedule === 'bhadra' ? 'active' : ''}`}
            onClick={() => setActiveBranchSchedule('bhadra')}
          >
            Bhadra Branch
          </button>
        </div>

        <div>
          {(activeBranchSchedule === 'all' || activeBranchSchedule === 'new-market') && (
            <div className="branch-schedule-block">
              <div className="branch-schedule-header">
                <div className="branch-schedule-info">
                  <h3>New Market Branch Schedule</h3>
                  <p>
                    3rd Floor, Bangali Bhoj Building, beside Nadia Furniture, next to P.G. Tower &amp; Theme Omar Plaza
                  </p>
                </div>
                <div className="branch-schedule-actions">
                  <button
                    type="button"
                    className="btn-primary btn-primary-sm"
                    onClick={() => handleOpenAdmission('6-month', 'new-market')}
                  >
                    Join New Market <ArrowUpRight size={14} />
                  </button>
                  <a
                    href={BRANCHES[0].mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-dark"
                  >
                    <MapPin size={14} /> Maps
                  </a>
                  <a
                    href="https://wa.me/?text=Hello%20Fitness%20Zone%20Rajshahi%2C%20I%20would%20like%20to%20inquire%20about%20the%20New%20Market%20Branch%20schedule%20and%20admission."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-dark"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                </div>
              </div>

              <div className="schedule-card-grid">
                <div className="schedule-box">
                  <div className="schedule-box-header">
                    <div>
                      <h4 className="schedule-box-title">Combined Hours</h4>
                      <span className="schedule-box-sub">Male &amp; Female Members</span>
                    </div>
                    <span className="schedule-type-label">Combined</span>
                  </div>

                  <div>
                    {SCHEDULES['new-market'].combined.map((slot, idx) => (
                      <div className="slot-row" key={idx}>
                        <span className="slot-period">{slot.period}</span>
                        <span className="slot-time">
                          <Clock3 size={14} /> {slot.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="schedule-box female-box">
                  <div className="schedule-box-header">
                    <div>
                      <h4 className="schedule-box-title">Female-Only Hours</h4>
                      <span className="schedule-box-sub">Exclusive access for female members</span>
                    </div>
                    <span className="schedule-type-label">Women Only</span>
                  </div>

                  <div>
                    {SCHEDULES['new-market'].femaleOnly.map((slot, idx) => (
                      <div className="slot-row" key={idx}>
                        <span className="slot-period">{slot.period}</span>
                        <span className="slot-time">
                          <Clock3 size={14} /> {slot.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {(activeBranchSchedule === 'all' || activeBranchSchedule === 'bhadra') && (
            <div className="branch-schedule-block">
              <div className="branch-schedule-header">
                <div className="branch-schedule-info">
                  <h3>Bhadra Branch Schedule</h3>
                  <p>Ismail Heights Building (Tasty Treat), Bhadra More, Rajshahi</p>
                </div>
                <div className="branch-schedule-actions">
                  <button
                    type="button"
                    className="btn-primary btn-primary-sm"
                    onClick={() => handleOpenAdmission('6-month', 'bhadra')}
                  >
                    Join Bhadra More <ArrowUpRight size={14} />
                  </button>
                  <a
                    href={BRANCHES[1].mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-dark"
                  >
                    <MapPin size={14} /> Maps
                  </a>
                  <a
                    href="https://wa.me/?text=Hello%20Fitness%20Zone%20Rajshahi%2C%20I%20would%20like%20to%20inquire%20about%20the%20Bhadra%20Branch%20schedule%20and%20admission."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-dark"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                </div>
              </div>

              <div className="schedule-card-grid">
                <div className="schedule-box">
                  <div className="schedule-box-header">
                    <div>
                      <h4 className="schedule-box-title">Combined Hours</h4>
                      <span className="schedule-box-sub">Male &amp; Female Members</span>
                    </div>
                    <span className="schedule-type-label">Combined</span>
                  </div>

                  <div>
                    {SCHEDULES.bhadra.combined.map((slot, idx) => (
                      <div className="slot-row" key={idx}>
                        <span className="slot-period">{slot.period}</span>
                        <span className="slot-time">
                          <Clock3 size={14} /> {slot.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="schedule-box female-box">
                  <div className="schedule-box-header">
                    <div>
                      <h4 className="schedule-box-title">Female-Only Hours</h4>
                      <span className="schedule-box-sub">Continuous daytime dedicated session</span>
                    </div>
                    <span className="schedule-type-label">Women Only</span>
                  </div>

                  <div>
                    {SCHEDULES.bhadra.femaleOnly.map((slot, idx) => (
                      <div className="slot-row" key={idx}>
                        <span className="slot-period">{slot.period}</span>
                        <span className="slot-time">
                          <Clock3 size={14} /> {slot.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04: FREE STEAM BATH & LOCAL MERCHANT DISCOUNTS */}
      <section className="section-band section-band-bordered container" id="benefits">
        <div className="steam-spotlight">
          <div className="steam-copy-col">
            <div className="steam-kicker">04. Complimentary Recovery</div>
            <h2 className="steam-title">Free Steam Bath at Both Branches.</h2>
            <p className="steam-desc">
              {BUSINESS_INFO.steamBathHighlight} Speed up muscle recovery, reduce soreness, and unwind
              after intense training sessions at zero extra charge.
            </p>

            <div className="steam-highlights-row">
              <div>
                <div className="steam-stat-val">BDT 0</div>
                <div className="steam-stat-label">Included with every active plan</div>
              </div>
              <div>
                <div className="steam-stat-val">Both Clubs</div>
                <div className="steam-stat-label">Available at New Market &amp; Bhadra</div>
              </div>
            </div>
          </div>

          <div className="steam-media-col">
            <img
              src="/images/steam-bath-recovery.jpg"
              alt="Cedarwood and basalt stone steam bath recovery suite at Fitness Zone Rajshahi"
              referrerPolicy="no-referrer"
              className="steam-media-img"
            />
          </div>
        </div>

        <div id="discounts">
          <div className="discounts-header">
            <div>
              <div className="section-index">04B. Member Card Privileges</div>
              <h3 className="discounts-title">8 Local Partner Discounts</h3>
            </div>
            <p className="discounts-sub">
              Present your active Fitness Zone Rajshahi membership card at any participating partner below
              to receive instant member savings.
            </p>
          </div>

          <div className="discount-grid">
            {DISCOUNT_PARTNERS.map((partner, idx) => (
              <div className="discount-card" key={idx}>
                <div>
                  <div className="discount-category">{partner.category}</div>
                  <h4 className="discount-partner-name">{partner.name}</h4>
                </div>
                <div>
                  <div className="discount-value">{partner.discount}</div>
                  <div className="discount-notice">Show membership card at checkout</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: FAQ */}
      <section className="section-band section-band-bordered container" id="faq">
        <div className="section-header-grid">
          <div>
            <div className="section-index">05. Frequently Asked Questions</div>
            <h2 className="section-title">Everything You Need to Know.</h2>
          </div>
          <p className="section-lead">
            Direct answers on dual-branch access, BDT membership pricing, monthly renewals, steam bath
            availability, and female-only sessions.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, idx) => (
            <div className="faq-item" key={idx}>
              <button
                type="button"
                className="faq-question-btn"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                aria-expanded={openFaq === idx}
                aria-controls={`faq-answer-${idx}`}
                id={`faq-header-${idx}`}
              >
                <span>{faq.question}</span>
                <span className="faq-toggle-symbol" aria-hidden="true">
                  {openFaq === idx ? '−' : '+'}
                </span>
              </button>
              {openFaq === idx && (
                <div
                  className="faq-answer-content"
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-header-${idx}`}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CONVERSION BAND */}
      <section className="join-section" id="join">
        <div className="container join-grid">
          <div>
            <div className="dual-privilege-kicker">Rajshahi Dual-Branch Fitness</div>
            <h2 className="join-title">Ready to Train at Both Branches?</h2>
            <p className="join-copy">
              Take admission at New Market or Bhadra and work out across both clubs, with complimentary
              steam bath recovery and dedicated female-only workout hours.
            </p>
          </div>

          <div className="join-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => handleOpenAdmission('6-month', 'new-market')}
            >
              Take Admission <ArrowUpRight size={16} />
            </button>
            <a className="btn-secondary-light" href="#pricing">
              Compare Plans (BDT) <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="container footer-top">
          <div className="footer-brand">
            <BrandLogo variant="footer" />
            <p>
              Premier dual-branch strength and fitness club in Rajshahi. One membership unlocks both New
              Market and Bhadra branches with complimentary steam bath facilities.
            </p>
          </div>

          <div className="footer-col">
            <h5>New Market Branch</h5>
            <div className="footer-branch-item">
              <strong>3rd Floor, Bangali Bhoj Building</strong>
              Beside Nadia Furniture, next to P.G. Tower &amp; Theme Omar Plaza, New Market, Rajshahi, Bangladesh.
              <div>
                <a
                  href={BRANCHES[0].mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-link"
                >
                  <MapPin size={13} /> Open in Google Maps <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h5>Bhadra Branch</h5>
            <div className="footer-branch-item">
              <strong>Ismail Heights Building</strong>
              Tasty Treat, Bhadra More, Rajshahi, Bangladesh.
              <div>
                <a
                  href={BRANCHES[1].mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-link"
                >
                  <MapPin size={13} /> Open in Google Maps <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h5>Navigation</h5>
            <ul>
              <li><a href="#branches">Our Branches</a></li>
              <li><a href="#pricing">Memberships &amp; Pricing</a></li>
              <li><a href="#schedule">Workout Schedule</a></li>
              <li><a href="#benefits">Free Steam Bath</a></li>
              <li><a href="#discounts">Partner Discounts</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li>
                <a
                  href="https://wa.me/?text=Hello%20Fitness%20Zone%20Rajshahi%2C%20I%20would%20like%20to%20inquire%20about%20gym%20admission."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <MessageCircle size={14} style={{ color: 'var(--brand-red)' }} /> WhatsApp Desk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Fitness Zone Rajshahi. All rights reserved.</span>
          <span>New Market &amp; Bhadra More · Rajshahi, Bangladesh</span>
          <span>
            Made by{' '}
            <a
              href="https://floraxen-labs.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#ffffff', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Floraxen Labs
            </a>
          </span>
        </div>
      </footer>

      {/* ADMISSION INQUIRY MODAL */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            {!admissionFormSubmitted ? (
              <div>
                <div style={{ marginBottom: '18px' }}>
                  <BrandLogo variant="modal" linkToTop={false} />
                </div>

                <div className="section-index">Admission Inquiry</div>
                <h3
                  id="modal-title"
                  style={{
                    fontFamily: 'var(--font-display), sans-serif',
                    fontSize: '30px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    margin: '0 0 8px',
                    lineHeight: 1,
                  }}
                >
                  Join Fitness Zone Rajshahi
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '20px', lineHeight: 1.5 }}>
                  Admission at either branch grants workout access at <strong>both</strong> branches.
                </p>

                {submitError && (
                  <div className="form-error-banner" role="alert">
                    <AlertCircle size={16} />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleFormSubmit}>
                  <div className="form-field">
                    <label className="form-label" htmlFor="plan-select">
                      Select Membership Package
                    </label>
                    <select
                      id="plan-select"
                      className="form-select"
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                    >
                      {MEMBERSHIP_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {pkg.totalPrice}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="branch-select">
                      Primary Branch for Card Pickup
                    </label>
                    <select
                      id="branch-select"
                      className="form-select"
                      value={selectedBranch}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                    >
                      {BRANCHES.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} ({b.shortName})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="session-select">
                      Preferred Workout Shift
                    </label>
                    <select
                      id="session-select"
                      className="form-select"
                      value={sessionPreference}
                      onChange={(e) => setSessionPreference(e.target.value as 'combined' | 'female-only')}
                    >
                      <option value="combined">Combined Session (Male &amp; Female)</option>
                      <option value="female-only">Dedicated Female-Only Session</option>
                    </select>
                  </div>

                  {currentPlanObj.breakdown && (
                    <div className="breakdown-box" style={{ marginBottom: '16px' }}>
                      <div className="breakdown-heading">Selected Package Breakdown</div>
                      {currentPlanObj.breakdown.map((item, idx) => (
                        <div className="breakdown-row" key={idx}>
                          <span>{item.label}</span>
                          <strong>{item.amount}</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="form-field">
                    <label className="form-label" htmlFor="applicant-name">
                      Full Name
                    </label>
                    <input
                      id="applicant-name"
                      type="text"
                      required
                      placeholder="e.g. Tanvir Ahmed"
                      className="form-input"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="applicant-phone">
                      Contact / Phone Number
                    </label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      required
                      placeholder="e.g. 017XXXXXXXX"
                      className="form-input"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div
                    style={{
                      background: 'var(--paper-elevated)',
                      padding: '14px 16px',
                      fontSize: '13px',
                      marginBottom: '20px',
                      borderRadius: '8px',
                      border: '1px solid var(--line)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Total Amount Payable</span>
                      <strong className="font-mono-tabular" style={{ fontSize: '18px' }}>
                        {currentPlanObj.totalPrice}
                      </strong>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>
                      Includes dual-branch access and free steam bath facilities.
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%' }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="form-spinner" /> Processing Admission...
                      </>
                    ) : (
                      <>
                        Submit Admission Request <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '12px 0' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'var(--brand-red)',
                    color: '#ffffff',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <Check size={24} />
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display), sans-serif',
                    fontSize: '28px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    margin: '0 0 8px',
                  }}
                >
                  Admission Request Received
                </h3>

                {admissionReceipt && (
                  <div
                    className="font-mono-tabular"
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--muted)',
                      marginBottom: '16px',
                    }}
                  >
                    Reference ID: {admissionReceipt.id}
                  </div>
                )}

                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '20px' }}>
                  Thank you, <strong style={{ color: 'var(--ink)' }}>{applicantName || 'Member'}</strong>. Your
                  admission request for the <strong style={{ color: 'var(--ink)' }}>{currentPlanObj.name}</strong>{' '}
                  ({currentPlanObj.totalPrice}) at{' '}
                  <strong style={{ color: 'var(--ink)' }}>{currentBranchObj.name}</strong> has been recorded.
                </p>

                <div
                  style={{
                    background: 'var(--paper-elevated)',
                    border: '1px solid var(--line)',
                    borderRadius: '8px',
                    padding: '16px',
                    textAlign: 'left',
                    fontSize: '13px',
                    marginBottom: '20px',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '4px' }}>Card Pickup &amp; Orientation</div>
                  <div style={{ color: 'var(--muted)', lineHeight: 1.5 }}>
                    Visit the <strong>{currentBranchObj.name}</strong> ({currentBranchObj.floor}) to collect your
                    membership card and activate your dual-branch access.
                  </div>
                </div>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hello Fitness Zone Rajshahi! I have submitted my admission request.\n\nRef: ${admissionReceipt?.id || 'Pending'}\nName: ${applicantName}\nPhone: ${applicantPhone}\nPlan: ${currentPlanObj.name} (${currentPlanObj.totalPrice})\nBranch: ${currentBranchObj.name}\nShift: ${sessionPreference === 'female-only' ? 'Female-Only Session' : 'Combined Session'}\n\nPlease confirm my membership card pickup.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ width: '100%', marginBottom: '12px' }}
                >
                  <MessageCircle size={16} /> Confirm on WhatsApp <ExternalLink size={14} />
                </a>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="btn-secondary-dark"
                    style={{ flex: 1 }}
                    onClick={handleResetAdmissionForm}
                  >
                    Select Another Plan
                  </button>
                  <button
                    type="button"
                    className="btn-secondary-dark"
                    style={{ flex: 1, background: 'var(--ink)', color: '#ffffff', borderColor: 'var(--ink)' }}
                    onClick={() => setIsModalOpen(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

import type { User } from '@/types'

// The 7 row shapes the fake list repeats.
const SAMPLES: User[] = [
  {
    id: 'usr_demo01',
    name: 'Demo User 01',
    status: 'active',
    isVerified: true,
    age: 26,
    gender: 'Female',
    city: 'Mumbai',
    plan: 'Gold',
    matches: 412,
    reports: 0,
    joinedOn: '2025-03-12',
  },
  {
    id: 'usr_demo02',
    name: 'Demo User 02',
    status: 'flagged',
    isVerified: true,
    age: 29,
    gender: 'Male',
    city: 'Bengaluru',
    plan: 'Plus',
    matches: 187,
    reports: 4,
    joinedOn: '2026-01-03',
  },
  {
    id: 'usr_demo03',
    name: 'Demo User 03',
    status: 'pending',
    isVerified: false,
    age: 24,
    gender: 'Female',
    city: 'Hyderabad',
    plan: 'Free',
    matches: 23,
    reports: 0,
    joinedOn: '2026-11-24',
  },
  {
    id: 'usr_demo04',
    name: 'Demo User 04',
    status: 'active',
    isVerified: true,
    age: 31,
    gender: 'Male',
    city: 'Delhi',
    plan: 'Plus',
    matches: 12560,
    reports: 0,
    joinedOn: '2025-08-19',
  },
  {
    id: 'usr_demo05',
    name: 'Demo User 05',
    status: 'suspended',
    isVerified: false,
    age: 35,
    gender: 'Non-binary',
    city: 'Pune',
    plan: 'Free',
    matches: 94,
    reports: 2,
    joinedOn: '2025-09-03',
  },
  {
    id: 'usr_demo06',
    name: 'Demo User 06',
    status: 'banned',
    isVerified: false,
    age: 22,
    gender: 'Male',
    city: 'Jaipur',
    plan: 'Free',
    matches: 5,
    reports: 11,
    joinedOn: '2026-06-07',
  },
  {
    id: 'usr_demo07',
    name: 'Demo User 07',
    status: 'active',
    isVerified: false,
    age: 41,
    gender: 'Female',
    city: 'Kochi',
    plan: 'Gold',
    matches: 1203,
    reports: 1,
    joinedOn: '2024-12-30',
  },
]

// 12 pages of 10.
const COUNT = 120

/**
 * Stand-in rows until the users API exists: 120 users, so the list has 12 pages of 10 and every
 * pagination case (both gaps, near start, near end) can be clicked through. Names and ids are
 * obviously fake (Demo User 001, usr_demo001): no real user data here.
 * Gotcha: every 7th row repeats the same sample; only the name and id tell them apart.
 */
export const FAKE_USERS: User[] = Array.from(
  { length: Math.ceil(COUNT / SAMPLES.length) },
  () => SAMPLES,
)
  .flat()
  .slice(0, COUNT)
  .map((sample, i) => {
    const number = String(i + 1).padStart(3, '0')
    return { ...sample, id: `usr_demo${number}`, name: `Demo User ${number}` }
  })

export async function loadRecentPlanReviews() { return []; }
export async function requestPlanReview() { return { created: false, reason: 'none' }; }
export async function acceptPlanReview() { return { appliedChangeCount: 0 }; }
export async function dismissPlanReview() {}

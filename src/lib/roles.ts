export type Role='user'|'admin';
export const hasRole=(role:string|null|undefined,allowed:Role[])=>!!role&&allowed.includes(role as Role);
export const canAccessAdmin=(r?:string|null)=>hasRole(r,['admin']);

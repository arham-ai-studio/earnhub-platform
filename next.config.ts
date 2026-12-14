import type {NextConfig} from 'next';
const c:NextConfig={async redirects(){return [
 {source:'/marketplace',destination:'/dashboard/tasks',permanent:false},
 {source:'/advertise',destination:'/',permanent:false},
 {source:'/advertiser/:path*',destination:'/dashboard',permanent:false},
 {source:'/dashboard/earn',destination:'/dashboard/tasks',permanent:false},
 {source:'/dashboard/watch-ads',destination:'/dashboard/tasks',permanent:false},
 {source:'/dashboard/sponsored',destination:'/dashboard/tasks',permanent:false},
 {source:'/dashboard/daily',destination:'/dashboard/tasks',permanent:false},
 {source:'/dashboard/referrals',destination:'/dashboard',permanent:false},
 {source:'/admin/advertisers',destination:'/admin',permanent:false},
 {source:'/admin/campaigns',destination:'/admin/submissions',permanent:false},
 {source:'/admin/tasks',destination:'/admin/submissions',permanent:false},
]}};
export default c;

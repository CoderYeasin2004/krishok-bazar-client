
export const languages = ["en", "bn"] as const

export type Language = (typeof languages)[number]

export const defaultLanguage: Language = "en"

export const languageNames: Record<Language, string> = {
  en: "English",
  bn: "বাংলা",
}

const en = {
  "meta.site.title": "Krishok Bazar — Fresh harvests, pre-ordered",
  "meta.site.description":
    "Pre-order fresh, seasonal harvests directly from Bangladeshi farms and receive them at your door.",
  "meta.about.title": "About · Krishok Bazar",
  "meta.about.description":
    "Krishok Bazar connects Bangladeshi farmers directly with buyers — fresh harvests, fair prices and a transparent farm-to-home marketplace.",
  "meta.login.title": "Sign In · Krishok Bazar",
  "meta.login.description":
    "Sign in to your Krishok Bazar account to pre-order fresh harvests from Bangladeshi farms.",
  "meta.register.title": "Register · Krishok Bazar",
  "meta.register.description":
    "Create a Krishok Bazar account as a buyer or a farmer group operator.",

  "brand.home": "Krishok Bazar — home",
  "brand.nameFirst": "Krishok",
  "brand.nameSecond": "Bazar",
  "brand.tagline": "Farm to home",

  "layout.skipToContent": "Skip to content",

  "language.label": "Language",
  "language.english": "English",
  "language.bangla": "বাংলা",
  "language.shortEnglish": "EN",
  "language.shortBangla": "বাংলা",

  "nav.primary": "Primary",
  "nav.mobilePrimary": "Mobile primary",
  "nav.home": "Home",
  "nav.harvestBatches": "Harvest Batches",
  "nav.aiAssistant": "AI Assistant",
  "nav.about": "About",
  "nav.themeToggle": "Toggle color theme",
  "nav.openMenu": "Open navigation menu",
  "nav.closeMenu": "Close navigation menu",
  "nav.menuTitle": "Navigation menu",
  "nav.menuDescription":
    "Browse Krishok Bazar pages and access your account.",
  "nav.current": "Current",
  "nav.account": "Account",
  "nav.login": "Login",
  "nav.register": "Register",
  "nav.dashboard": "Dashboard",
  "nav.editProfile": "Edit Profile",

  "footer.tagline": "From Bangladeshi farms to your family table.",
  "footer.description":
    "Krishok Bazar is a farm-to-home pre-order platform connecting mindful households with seasonal harvests from local growers — fresh, fair and traceable.",
  "footer.quickLinks": "Quick Links",
  "footer.cropCategories": "Crop Categories",
  "footer.contact": "Contact",
  "footer.contact.email": "Email",
  "footer.contact.phone": "Phone",
  "footer.contact.address": "Address",
  "footer.contact.addressValue": "Bangladesh",
  "footer.contactNote":
    "Contact details are placeholders until official channels are announced.",
  "footer.copyright": "© {{year}} Krishok Bazar. All rights reserved.",
  "footer.socialLabel": "Social links",
  "footer.socialLinkLabel": "{{platform}} — link placeholder",

  "category.all": "All",
  "category.fruits": "Fruits",
  "category.vegetables": "Vegetables",
  "category.riceGrains": "Rice & Grains",
  "category.fish": "Fish",
  "category.honeyDairy": "Honey & Dairy",
  "category.spices": "Spices",

  "home.hero.badge": "Farm-to-home harvest pre-orders",
  "home.hero.titleLead": "Fresh harvests,",
  "home.hero.titleAccent": "pre-ordered with care.",
  "home.hero.description":
    "Krishok Bazar connects your kitchen directly with Bangladeshi farms. Reserve the season's harvest before it leaves the field and receive it at its freshest.",
  "home.hero.browse": "Browse harvest batches",
  "home.hero.howItWorks": "How it works",
  "home.hero.cardEyebrow": "The Krishok Bazar way",
  "home.hero.cardTitleLead": "Know what's growing.",
  "home.hero.cardTitleAccent": "Reserve it before it's picked.",
  "home.hero.steps.choose": "Choose a harvest batch",
  "home.hero.steps.preorder": "Place your pre-order",
  "home.hero.steps.receive": "Receive it fresh at home",
  "home.latestBatches.title": "Latest Harvest Batches",
  "home.latestBatches.subtitle": "Fresh batches ready to pre-order",
  "home.latestBatches.viewAll": "View all batches",
  "home.values.heading": "How Krishok Bazar works",
  "home.values.reserved.title": "Reserved before harvest",
  "home.values.reserved.description":
    "Pick a harvest batch while it is still growing in the field.",
  "home.values.direct.title": "Direct from growers",
  "home.values.direct.description":
    "Every basket is sourced straight from Bangladeshi farms.",
  "home.values.fresh.title": "Fresh to your door",
  "home.values.fresh.description":
    "Delivered at peak freshness, from field to home.",
  "home.why.badge": "The direct advantage",
  "home.why.titleLead": "Why buy directly",
  "home.why.titleAccent": "from farmers?",
  "home.why.description":
    "Shorten the journey from field to table — supporting local growers and enjoying harvests at their freshest.",
  "home.why.direct.title": "Direct from Farmers",
  "home.why.direct.description":
    "Buy directly from farmers without unnecessary middlemen.",
  "home.why.fair.title": "Fair Pricing",
  "home.why.fair.description": "Fair value for both farmers and buyers.",
  "home.why.fresh.title": "Fresh Harvest",
  "home.why.fresh.description":
    "Get fresh produce directly from local farms.",
  "home.why.transparent.title": "Transparent Sourcing",
  "home.why.transparent.description": "Know where your produce comes from.",

  "about.hero.badge": "Our Story",
  "about.hero.titleLead": "From Local Farms",
  "about.hero.titleAccent": "to Your Home",
  "about.hero.description":
    "Krishok Bazar bridges the gap between farmer groups and city buyers with fresh, fair and reliable produce.",
  "about.hero.browse": "Browse Harvests",
  "about.hero.sell": "Sell Your Harvest",
  "about.ecosystem.titleLead": "A Better Way to Bring",
  "about.ecosystem.titleAccent": "Harvest Home",
  "about.ecosystem.description":
    "Krishok Bazar connects farmers and buyers through a simple, transparent process.",
  "about.ecosystem.farmer": "Farmer",
  "about.ecosystem.harvestBatch": "Harvest Batch",
  "about.ecosystem.krishokBazar": "Krishok Bazar",
  "about.ecosystem.buyer": "Buyer",
  "about.ecosystem.delivery": "Delivery",
  "about.missionVision.titleLead": "Our Mission &",
  "about.missionVision.titleAccent": "Vision",
  "about.mission.title": "Our Mission",
  "about.mission.description":
    "To connect farmers directly with buyers and promote fair agricultural trade.",
  "about.vision.title": "Our Vision",
  "about.vision.description":
    "To build a transparent and accessible farm-to-home marketplace.",
  "about.how.title": "How It Works",
  "about.how.description":
    "From the field to your doorstep in four simple steps.",
  "about.how.choose": "Choose a Harvest",
  "about.how.preorder": "Pre-order in kg",
  "about.how.pay": "Pay Securely",
  "about.how.delivery": "Get It Delivered After Harvest",
  "about.why.title": "Why Choose Krishok Bazar",
  "about.why.direct.title": "Direct from Farmers",
  "about.why.direct.description": "Buy directly from farmer groups.",
  "about.why.fair.title": "Fair Pricing",
  "about.why.fair.description": "Get the best price.",
  "about.why.fresh.title": "Fresh Harvest",
  "about.why.fresh.description": "Enjoy farm-fresh produce.",
  "about.why.transparent.title": "Transparent Sourcing",
  "about.why.transparent.description":
    "Know where your food comes from.",
  "about.cta.titleLead": "Let's Make Every",
  "about.cta.titleAccent": "Harvest Count",
  "about.cta.description":
    "Explore our fresh harvests and support local farmers.",
  "about.cta.button": "Explore Harvests",

  "states.loadingHomepageAria": "Loading Krishok Bazar homepage",
  "states.loadingHomepage": "Loading Krishok Bazar homepage…",
  "states.loading": "Loading…",
  "states.loadingContent": "Loading content",
  "states.error.title": "Something went wrong",
  "states.error.description":
    "We couldn't load this page. Please try again.",
  "states.empty.title": "Nothing here yet",
  "states.empty.description": "Check back soon for updates.",
  "states.notFound.title": "Page not found",
  "states.notFound.description":
    "The page you are looking for does not exist.",
  "states.unauthorized.title": "Access denied",
  "states.unauthorized.description":
    "You do not have permission to view this page.",
  "states.unauthorized.eyebrow": "RESTRICTED AREA",
  "states.unauthorized.note":
    "If you believe this is a mistake, please contact the administrator.",
  "states.unauthorized.checking": "Checking your account...",
  "states.unauthorized.dashboard": "Go to My Dashboard",
  "states.unauthorized.login": "Sign In to Continue",
  "states.unauthorized.home": "Back to Home",
  "states.unauthorized.footer": "Fresh harvests, fair prices.",

  "common.actions.save": "Save",
  "common.actions.cancel": "Cancel",
  "common.actions.submit": "Submit",
  "common.actions.confirm": "Confirm",
  "common.actions.delete": "Delete",
  "common.actions.edit": "Edit",
  "common.actions.update": "Update",
  "common.actions.viewDetails": "View details",
  "common.actions.search": "Search",
  "common.actions.filter": "Filter",
  "common.actions.clear": "Clear",
  "common.actions.apply": "Apply",
  "common.actions.back": "Back",
  "common.actions.next": "Next",
  "common.actions.continue": "Continue",
  "common.actions.retry": "Try again",
  "common.actions.close": "Close",
  "common.actions.remove": "Remove",
  "common.actions.loading": "Loading…",
  "common.actions.saving": "Saving…",
  "common.actions.submitting": "Submitting…",
  "common.labels.optional": "Optional",
  "common.labels.required": "Required",
  "common.units.kg": "kg",
  "common.units.taka": "৳",

  "auth.login.eyebrow": "Account access",
  "auth.login.title": "Welcome back",
  "auth.login.subtitle": "Sign in to pre-order fresh harvests.",
  "auth.register.eyebrow": "Join Krishok Bazar",
  "auth.register.title": "Create your account",
  "auth.register.subtitle":
    "Join Krishok Bazar to buy or sell fresh harvests.",
  "auth.logout": "Logout",
  "auth.email": "Email",
  "auth.password": "Password",
  "auth.confirmPassword": "Confirm password",
  "auth.fullName": "Full name",
  "auth.phone": "Phone number",
  "auth.district": "District",
  "auth.selectDistrict": "Select your district",
  "auth.forgotPassword": "Forgot password?",
  "auth.rememberMe": "Remember me",
  "auth.orContinueWith": "Or continue with",
  "auth.googleSignIn": "Continue with Google",
  "auth.noAccount": "Don't have an account?",
  "auth.haveAccount": "Already have an account?",
  "auth.loginAction": "Sign In",
  "auth.registerAction": "Register",
  "auth.loginLink": "Sign In",
  "auth.registerLink": "Register",
  "auth.role": "Account type",
  "auth.role.buyer": "Buyer",
  "auth.role.farmer": "Farmer",
  "auth.role.user": "User",
  "auth.role.operator": "Operator",
  "auth.role.admin": "Admin",
  "auth.accountType": "Account type",
  "auth.accountType.user": "User (Buyer)",
  "auth.accountType.userDescription":
    "Pre-order fresh harvests directly from local farms.",
  "auth.accountType.operator": "Operator (Farmer Group)",
  "auth.accountType.operatorDescription":
    "Manage and sell harvests for a farm or farmer group.",
  "auth.farmGroupName": "Farm / Group Name",
  "auth.farmGroupNamePlaceholder": "Enter your farm or farmer group name",
  "auth.farmGroupNameHelp": "Required for Operator (Farmer Group) accounts.",
  "auth.passwordHint":
    "At least 6 characters, including uppercase and lowercase letters.",
  "auth.termsLabel": "I agree to the Terms and Conditions.",
  "auth.showPassword": "Show password",
  "auth.hidePassword": "Hide password",
  "auth.notice.forgot": "Password recovery is not connected yet.",
  "auth.error.login":
    "Unable to sign in. Please check your details and try again.",
  "auth.error.register":
    "Unable to create your account. Please check your details and try again.",
  "auth.error.google":
    "Google sign-in could not be started. Please try again.",
  "auth.error.logout": "Unable to log out. Please try again.",

  "harvest.title": "Harvest Batches",
  "harvest.subtitle":
    "Pre-order fresh, seasonal harvests directly from local farms.",
  "harvest.searchPlaceholder": "Search by batch title or crop name",
  "harvest.filters.category": "Category",
  "harvest.filters.district": "District",
  "harvest.filters.allCategories": "All categories",
  "harvest.filters.allDistricts": "All districts",
  "harvest.filters.sort": "Sort by",
  "harvest.sort.default": "Newest first",
  "harvest.sort.priceAsc": "Price: Low to High",
  "harvest.sort.priceDesc": "Price: High to Low",
  "harvest.sort.dateAsc": "Harvest date: Earliest",
  "harvest.sort.dateDesc": "Newest first",
  "harvest.filters.clear": "Clear filters",
  "harvest.results.summary": "Showing {{from}}–{{to}} of {{total}} harvest batches",
  "harvest.results.total": "{{total}} harvest batches",
  "harvest.pagination.label": "Harvest batches pagination",
  "harvest.pagination.previous": "Previous",
  "harvest.pagination.next": "Next",
  "harvest.pagination.goToPage": "Go to page {{page}}",
  "harvest.pagination.pageOf": "Page {{page}} of {{totalPages}}",
  "harvest.pagination.morePages": "More pages",
  "harvest.empty.title": "No harvest batches found",
  "harvest.empty.description":
    "Try a different category or check back soon for new harvests.",
  "harvest.preorder": "Pre-order now",
  "harvest.harvestedOn": "Expected harvest",
  "batch.details.title": "Batch Details",
  "batch.cropDetails": "Crop details",
  "batch.category": "Category",
  "batch.farmer": "Farmer",
  "batch.operator": "Operator",
  "batch.operatorInfo": "Operator information",
  "batch.farm": "Farm",
  "batch.pricePerKg": "Price per kg",
  "batch.availableQuantity": "Available quantity",
  "batch.totalQuantity": "Total quantity",
  "batch.quantity": "Quantity (kg)",
  "batch.total": "Total",
  "batch.preorderAction": "Confirm pre-order",
  "batch.description": "About this harvest",
  "batch.noDescription":
    "No description has been added for this harvest yet.",
  "batch.minOrder": "Minimum order",
  "batch.deliveryDetails": "Delivery details",
  "batch.phone": "Phone number",
  "batch.deliveryCharge": "Delivery charge",
  "batch.notSpecified": "Not specified",
  "batch.backToList": "Back to harvest batches",
  "batch.available": "Available",
  "batch.soldOut": "Sold out",
  "batch.availableOfTotal": "{{available}} of {{total}} available",
  "batch.preorderTitle": "Pre-order this harvest",
  "batch.preorderSubtitle":
    "Choose a quantity to see your estimated price.",
  "batch.decreaseQuantity": "Decrease quantity",
  "batch.increaseQuantity": "Increase quantity",
  "batch.availableUpTo": "Up to {{max}}",
  "batch.minOrderHelp": "Minimum order is {{min}}.",
  "batch.quantityInvalidMin": "Enter at least {{min}}.",
  "batch.quantityInvalidMax": "Only {{max}} available.",
  "batch.orderSummary": "Price summary",
  "batch.subtotal": "Subtotal",
  "batch.estimatedTotal": "Estimated total",
  "batch.deliveryLater": "Delivery charge will be added later.",
  "batch.preorderUnavailable":
    "Online pre-orders aren't connected yet. Please check back soon.",
  "batch.orderCreating": "Creating your order…",
  "batch.paymentInitiating": "Initiating payment…",
  "batch.paymentRedirecting": "Redirecting to payment gateway…",
  "batch.verifyingPayment": "Verifying payment status…",
  "batch.notFound.title": "Batch not found",
  "batch.notFound.description":
    "This harvest batch may no longer be available.",

  "dashboard.user.title": "My Dashboard",
  "dashboard.user.subtitle": "Track your pre-orders and deliveries.",
  "dashboard.operator.title": "Operator Dashboard",
  "dashboard.operator.subtitle":
    "Manage harvest batches and orders.",
  "dashboard.admin.title": "Admin Dashboard",
  "dashboard.admin.subtitle":
    "Oversee users, farmers and marketplace activity.",
  "dashboard.profile": "Profile",
  "dashboard.myOrders": "My Pre-orders",
  "dashboard.harvests": "Harvests",
  "dashboard.orders": "Orders",
  "dashboard.users": "Users",
  "dashboard.farmers": "Farmers",
  "dashboard.reports": "Reports",
  "dashboard.settings": "Settings",

  "profile.title": "Profile",
  "profile.subtitle": "Manage your personal information.",
  "profile.personalInfo": "Personal information",
  "profile.address": "Address",
  "profile.district": "District",
  "profile.upazila": "Upazila",
  "profile.village": "Village",
  "profile.saveChanges": "Save changes",
  "profile.saving": "Saving...",
  "profile.saved": "Profile updated successfully.",
  "profile.image": "Profile image",
  "profile.selectImage": "Select image",
  "profile.changeImage": "Change image",
  "profile.removeImage": "Remove image",
  "profile.imageHint": "JPG, PNG, WebP or GIF, up to 5 MB",
  "profile.imageHelp": "Choose a new image to update your avatar. The backend uploads it to ImgBB server-side.",
  "profile.submitHint": "Changes are saved to your account. Avatar updates after a successful upload.",
  "profile.reset": "Reset",

  "forms.placeholders.name": "Enter your full name",
  "forms.placeholders.email": "Enter your email",
  "forms.placeholders.password": "Enter your password",
  "forms.placeholders.phone": "Enter your phone number",
  "forms.placeholders.address": "Enter your address",
  "forms.placeholders.search": "Search…",
  "forms.placeholders.select": "Select an option",
  "forms.placeholders.quantity": "Enter quantity in kg",

  "validation.required": "This field is required.",
  "validation.email": "Enter a valid email address.",
  "validation.phone": "Enter a valid Bangladeshi phone number.",
  "validation.passwordMin": "Password must be at least 6 characters.",
  "validation.passwordCase":
    "Password must include at least one uppercase and one lowercase letter.",
  "validation.passwordMatch": "Passwords do not match.",
  "validation.required.fullName": "Enter your full name.",
  "validation.required.email": "Enter your email address.",
  "validation.required.password": "Enter your password.",
  "validation.required.confirmPassword": "Please confirm your password.",
  "validation.required.phone": "Enter your phone number.",
  "validation.required.district": "Select your district.",
  "validation.required.farmGroupName": "Enter your farm or group name.",
  "validation.required.terms":
    "You must accept the Terms and Conditions to continue.",
  "validation.quantityPositive": "Quantity must be greater than zero.",
  "validation.invalidInput": "Please check the highlighted fields.",

  "toast.success": "Success",
  "toast.error": "Something went wrong",
  "toast.saved": "Changes saved.",
  "toast.deleted": "Item deleted.",
  "toast.preorderPlaced": "Your pre-order has been placed.",
  "toast.loggedIn": "Logged in successfully.",
  "toast.registered": "Account created successfully.",
  "toast.loggedOut": "Logged out successfully.",
  "toast.networkError": "Unable to connect. Please try again.",
  "order.payment.success.title": "Payment successful",
  "order.payment.success.description":
    "Your payment has been confirmed. Your order is now being processed.",
  "order.payment.pending.title": "Payment being processed",
  "order.payment.pending.description":
    "Your payment is being verified. Please check back shortly.",
  "order.payment.failure.title": "Payment failed",
  "order.payment.failure.description":
    "Your payment could not be processed. Please try again.",
  "order.payment.cancel.title": "Payment cancelled",
  "order.payment.cancel.description":
    "Your payment was cancelled. No charges were made.",
  "order.payment.viewOrders": "View my orders",
  "order.payment.retry": "Try again",
  "order.payment.statusFailed": "Payment failed",

  "aiAssistant.title": "Harvest Assistant",
  "aiAssistant.subtitle": "Ask about crops, harvest batches, ordering, delivery, and payments.",
  "aiAssistant.welcome":
    "Hi! I'm your Harvest Assistant. Ask me about available crops, harvest batches, prices, ordering, delivery, or payments, and I'll help you find what you need.",
  "aiAssistant.placeholder": "Type your question…",
  "aiAssistant.send": "Send",
  "aiAssistant.sending": "Sending…",
  "aiAssistant.emptyTitle": "No messages yet",
  "aiAssistant.emptyDescription":
    "Start a conversation with your Harvest Assistant.",
  "aiAssistant.error": "Failed to get a response. Please try again.",
  "aiAssistant.retry": "Try again",
  "aiAssistant.guestTitle": "Sign in to chat",
  "aiAssistant.guestDescription":
    "You need to be signed in to use the Harvest Assistant.",
  "aiAssistant.signIn": "Sign in",
} as const

export type TranslationKey = keyof typeof en
export type TranslationParams = Record<string, string | number>

const bn: Record<TranslationKey, string> = {
  "meta.site.title": "কৃষক বাজার — তাজা ফসল, আগাম অর্ডারে",
  "meta.site.description":
    "বাংলাদেশের খামার থেকে মৌসুমি তাজা ফসল সরাসরি আগাম অর্ডার করুন এবং ঘরে বসে বুঝে নিন।",
  "meta.about.title": "আমাদের সম্পর্কে · কৃষক বাজার",
  "meta.about.description":
    "কৃষক বাজার বাংলাদেশি চাষিদের সরাসরি ক্রেতাদের সঙ্গে যুক্ত করে — তাজা ফসল, ন্যায্য মূল্য এবং স্বচ্ছ খামার-থেকে-ঘর বাজার।",
  "meta.login.title": "সাইন ইন · কৃষক বাজার",
  "meta.login.description":
    "বাংলাদেশের খামার থেকে তাজা ফসল আগাম অর্ডার করতে আপনার কৃষক বাজার অ্যাকাউন্টে সাইন ইন করুন।",
  "meta.register.title": "নিবন্ধন · কৃষক বাজার",
  "meta.register.description":
    "ক্রেতা অথবা চাষি দলের অপারেটর হিসেবে আপনার কৃষক বাজার অ্যাকাউন্ট তৈরি করুন।",

  "brand.home": "কৃষক বাজার — হোম",
  "brand.nameFirst": "কৃষক",
  "brand.nameSecond": "বাজার",
  "brand.tagline": "খামার থেকে ঘরে",

  "layout.skipToContent": "মূল বিষয়বস্তুতে যান",

  "language.label": "ভাষা",
  "language.english": "ইংরেজি",
  "language.bangla": "বাংলা",
  "language.shortEnglish": "EN",
  "language.shortBangla": "বাংলা",

  "nav.primary": "প্রধান",
  "nav.mobilePrimary": "মোবাইল প্রধান নেভিগেশন",
  "nav.home": "হোম",
  "nav.harvestBatches": "ফসলের ব্যাচ",
  "nav.aiAssistant": "এআই সহায়ক",
  "nav.about": "আমাদের সম্পর্কে",
  "nav.themeToggle": "কালার থিম পরিবর্তন করুন",
  "nav.openMenu": "নেভিগেশন মেনু খুলুন",
  "nav.closeMenu": "নেভিগেশন মেনু বন্ধ করুন",
  "nav.menuTitle": "নেভিগেশন মেনু",
  "nav.menuDescription":
    "কৃষক বাজারের পৃষ্ঠাগুলো দেখুন এবং আপনার অ্যাকাউন্টে প্রবেশ করুন।",
  "nav.current": "বর্তমান",
  "nav.account": "অ্যাকাউন্ট",
  "nav.login": "লগ ইন",
  "nav.register": "নিবন্ধন",
  "nav.dashboard": "ড্যাশবোর্ড",
  "nav.editProfile": "প্রোফাইল সম্পাদনা করুন",

  "footer.tagline": "বাংলাদেশের খামার থেকে আপনার পরিবারের খাবারের টেবিলে।",
  "footer.description":
    "কৃষক বাজার একটি খামার-থেকে-ঘর প্রি-অর্ডার প্ল্যাটফর্ম, যা সচেতন পরিবারগুলোকে স্থানীয় চাষিদের মৌসুমি ফসলের সঙ্গে যুক্ত করে — তাজা, ন্যায্য ও উৎসসহ।",
  "footer.quickLinks": "দ্রুত লিংক",
  "footer.cropCategories": "ফসলের বিভাগ",
  "footer.contact": "যোগাযোগ",
  "footer.contact.email": "ইমেইল",
  "footer.contact.phone": "ফোন",
  "footer.contact.address": "ঠিকানা",
  "footer.contact.addressValue": "বাংলাদেশ",
  "footer.contactNote":
    "অফিসিয়াল যোগাযোগের মাধ্যম ঘোষণা না করা পর্যন্ত যোগাযোগের তথ্যগুলো নমুনা হিসেবে রয়েছে।",
  "footer.copyright": "© {{year}} কৃষক বাজার। সর্বস্বত্ব সংরক্ষিত।",
  "footer.socialLabel": "সোশ্যাল লিংক",
  "footer.socialLinkLabel": "{{platform}} — লিঙ্কের প্লেসহোল্ডার",

  "category.all": "সব",
  "category.fruits": "ফলমূল",
  "category.vegetables": "সবজি",
  "category.riceGrains": "ধান ও শস্য",
  "category.fish": "মাছ",
  "category.honeyDairy": "মধু ও দুগ্ধজাত",
  "category.spices": "মসলা",

  "home.hero.badge": "খামার থেকে ঘরে ফসলের প্রি-অর্ডার",
  "home.hero.titleLead": "তাজা ফসল,",
  "home.hero.titleAccent": "যত্ন নিয়ে আগাম অর্ডার।",
  "home.hero.description":
    "কৃষক বাজার আপনার রান্নাঘরকে সরাসরি বাংলাদেশের খামারগুলোর সঙ্গে যুক্ত করে। মৌসুমের ফসল মাঠ ছাড়ার আগেই তা সংরক্ষণ করুন এবং সবচেয়ে তাজা অবস্থায় ঘরে বুঝে নিন।",
  "home.hero.browse": "ফসলের ব্যাচ দেখুন",
  "home.hero.howItWorks": "এটি কীভাবে কাজ করে",
  "home.hero.cardEyebrow": "কৃষক বাজারের পথ",
  "home.hero.cardTitleLead": "জেনে নিন কী বাড়ছে।",
  "home.hero.cardTitleAccent": "তোলার আগেই তা সংরক্ষণ করুন।",
  "home.hero.steps.choose": "ফসলের ব্যাচ বাছাই করুন",
  "home.hero.steps.preorder": "আপনার প্রি-অর্ডার দিন",
  "home.hero.steps.receive": "ঘরে বসে তাজা ফসল বুঝে নিন",
  "home.latestBatches.title": "তाज़া ফসলের ব্যাচ",
  "home.latestBatches.subtitle": "প্রি-অর্ডারের জন্য তাজা ব্যাচ উপলব্ধ",
  "home.latestBatches.viewAll": "সকল ব্যাচ দেখুন",
  "home.values.heading": "কৃষক বাজার কীভাবে কাজ করে",
  "home.values.reserved.title": "ফসল ওঠার আগেই সংরক্ষিত",
  "home.values.reserved.description":
    "মাঠে ফসল বেড়ে ওঠার সময়েই ব্যাচটি বেছে নিন।",
  "home.values.direct.title": "সরাসরি চাষিদের কাছ থেকে",
  "home.values.direct.description":
    "প্রতিটি ঝুড়ির ফসল আসে সরাসরি বাংলাদেশের খামার থেকে।",
  "home.values.fresh.title": "তাজা পৌঁছাবে আপনার দরজায়",
  "home.values.fresh.description":
    "মাঠ থেকে ঘর পর্যন্ত পৌঁছাবে একদম সতেজ অবস্থায়।",
  "home.why.badge": "সরাসরি কেনার সুবিধা",
  "home.why.titleLead": "কেন সরাসরি",
  "home.why.titleAccent": "চাষিদের কাছ থেকে কিনবেন?",
  "home.why.description":
    "মাঠ থেকে টেবিল পর্যন্ত পথ ছোট করুন — স্থানীয় চাষিদের পাশে থাকুন এবং সবচেয়ে তাজা ফসল উপভোগ করুন।",
  "home.why.direct.title": "সরাসরি চাষিদের কাছ থেকে",
  "home.why.direct.description":
    "অপ্রয়োজনীয় মধ্যস্বত্বভোগী ছাড়াই সরাসরি চাষিদের কাছ থেকে কিনুন।",
  "home.why.fair.title": "ন্যায্য মূল্য",
  "home.why.fair.description":
    "চাষি ও ক্রেতা—উভয়ের জন্যই ন্যায্য মূল্য।",
  "home.why.fresh.title": "তাজা ফসল",
  "home.why.fresh.description":
    "স্থানীয় খামার থেকে সরাসরি তাজা ফসল পান।",
  "home.why.transparent.title": "স্বচ্ছ উৎস",
  "home.why.transparent.description":
    "আপনার ফসল কোথা থেকে আসছে তা জানুন।",

  "about.hero.badge": "আমাদের গল্প",
  "about.hero.titleLead": "স্থানীয় খামার থেকে",
  "about.hero.titleAccent": "আপনার ঘরে",
  "about.hero.description":
    "কৃষক বাজার তাজা, ন্যায্য ও নির্ভরযোগ্য ফসলের মাধ্যমে চাষি দল ও শহরের ক্রেতাদের মধ্যে সেতু গড়ে।",
  "about.hero.browse": "ফসল দেখুন",
  "about.hero.sell": "আপনার ফসল বিক্রি করুন",
  "about.ecosystem.titleLead": "ফসল ঘরে আনার",
  "about.ecosystem.titleAccent": "আরও ভালো উপায়",
  "about.ecosystem.description":
    "কৃষক বাজার সহজ ও স্বচ্ছ প্রক্রিয়ায় চাষি ও ক্রেতাদের যুক্ত করে।",
  "about.ecosystem.farmer": "চাষি",
  "about.ecosystem.harvestBatch": "ফসলের ব্যাচ",
  "about.ecosystem.krishokBazar": "কৃষক বাজার",
  "about.ecosystem.buyer": "ক্রেতা",
  "about.ecosystem.delivery": "ডেলিভারি",
  "about.missionVision.titleLead": "আমাদের লক্ষ্য ও",
  "about.missionVision.titleAccent": "দৃষ্টিভঙ্গি",
  "about.mission.title": "আমাদের লক্ষ্য",
  "about.mission.description":
    "চাষিদের সরাসরি ক্রেতাদের সঙ্গে যুক্ত করা এবং ন্যায্য কৃষিবাণিজ্যকে উৎসাহিত করা।",
  "about.vision.title": "আমাদের দৃষ্টিভঙ্গি",
  "about.vision.description":
    "একটি স্বচ্ছ ও সহজলভ্য খামার-থেকে-ঘর বাজার গড়ে তোলা।",
  "about.how.title": "এটি কীভাবে কাজ করে",
  "about.how.description":
    "মাঠ থেকে আপনার দরজা পর্যন্ত মাত্র চারটি সহজ ধাপে।",
  "about.how.choose": "ফসল বাছাই করুন",
  "about.how.preorder": "কেজিতে প্রি-অর্ডার করুন",
  "about.how.pay": "নিরাপদে পেমেন্ট করুন",
  "about.how.delivery": "ফসল তোলার পর ডেলিভারি নিন",
  "about.why.title": "কেন কৃষক বাজার বেছে নেবেন",
  "about.why.direct.title": "সরাসরি চাষিদের কাছ থেকে",
  "about.why.direct.description":
    "চাষি দলের কাছ থেকে সরাসরি কিনুন।",
  "about.why.fair.title": "ন্যায্য মূল্য",
  "about.why.fair.description": "সেরা মূল্য পান।",
  "about.why.fresh.title": "তাজা ফসল",
  "about.why.fresh.description":
    "খামারের টাটকা ফসল উপভোগ করুন।",
  "about.why.transparent.title": "স্বচ্ছ উৎস",
  "about.why.transparent.description":
    "আপনার খাবার কোথা থেকে আসে তা জানুন।",
  "about.cta.titleLead": "আসুন, প্রতিটি",
  "about.cta.titleAccent": "ফসলকেই গুরুত্ব দিই",
  "about.cta.description":
    "আমাদের তাজা ফসলগুলো দেখুন এবং স্থানীয় চাষিদের পাশে দাঁড়ান।",
  "about.cta.button": "ফসলগুলো দেখুন",

  "states.loadingHomepageAria": "কৃষক বাজারের হোমপেজ লোড হচ্ছে",
  "states.loadingHomepage": "কৃষক বাজারের হোমপেজ লোড হচ্ছে…",
  "states.loading": "লোড হচ্ছে…",
  "states.loadingContent": "বিষয়বস্তু লোড হচ্ছে",
  "states.error.title": "কিছু একটা সমস্যা হয়েছে",
  "states.error.description":
    "আমরা এই পৃষ্ঠাটি লোড করতে পারিনি। অনুগ্রহ করে আবার চেষ্টা করুন।",
  "states.empty.title": "এখনো কিছু নেই",
  "states.empty.description":
    "হালনাগাদের জন্য শীঘ্রই আবার দেখুন।",
  "states.notFound.title": "পৃষ্ঠাটি পাওয়া যায়নি",
  "states.notFound.description":
    "আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি নেই।",
  "states.unauthorized.title": "প্রবেশাধিকার নেই",
  "states.unauthorized.description":
    "এই পৃষ্ঠাটি দেখার অনুমতি আপনার নেই।",
  "states.unauthorized.eyebrow": "সীমাবদ্ধ এলাকা",
  "states.unauthorized.note":
    "আপনার মনে হলে এটি ভুল হয়েছে, অনুগ্রহ করে অ্যাডমিনিস্ট্রেটরের সাথে যোগাযোগ করুন।",
  "states.unauthorized.checking": "অ্যাকাউন্ট যাচাই হচ্ছে...",
  "states.unauthorized.dashboard": "আমার ড্যাশবোর্ডে যান",
  "states.unauthorized.login": "চালিয়ে যেতে সাইন ইন করুন",
  "states.unauthorized.home": "হোমে ফিরে যান",
  "states.unauthorized.footer": "সতেজ ফসল, ন্যায্য দাম।",

  "common.actions.save": "সংরক্ষণ করুন",
  "common.actions.cancel": "বাতিল",
  "common.actions.submit": "জমা দিন",
  "common.actions.confirm": "নিশ্চিত করুন",
  "common.actions.delete": "মুছে ফেলুন",
  "common.actions.edit": "সম্পাদনা",
  "common.actions.update": "আপডেট করুন",
  "common.actions.viewDetails": "বিস্তারিত দেখুন",
  "common.actions.search": "খুঁজুন",
  "common.actions.filter": "ফিল্টার",
  "common.actions.clear": "পরিষ্কার করুন",
  "common.actions.apply": "প্রয়োগ করুন",
  "common.actions.back": "ফিরে যান",
  "common.actions.next": "পরবর্তী",
  "common.actions.continue": "চালিয়ে যান",
  "common.actions.retry": "আবার চেষ্টা করুন",
  "common.actions.close": "বন্ধ করুন",
  "common.actions.remove": "সরান",
  "common.actions.loading": "লোড হচ্ছে…",
  "common.actions.saving": "সংরক্ষণ হচ্ছে…",
  "common.actions.submitting": "জমা দেওয়া হচ্ছে…",
  "common.labels.optional": "ঐচ্ছিক",
  "common.labels.required": "আবশ্যক",
  "common.units.kg": "কেজি",
  "common.units.taka": "৳",

  "auth.login.eyebrow": "অ্যাকাউন্ট প্রবেশ",
  "auth.login.title": "আবারও স্বাগতম",
  "auth.login.subtitle":
    "তাজা ফসলের প্রি-অর্ডার দিতে সাইন ইন করুন।",
  "auth.register.eyebrow": "কৃষক বাজারে যোগ দিন",
  "auth.register.title": "আপনার অ্যাকাউন্ট তৈরি করুন",
  "auth.register.subtitle":
    "তাজা ফসল কিনতে বা বিক্রি করতে কৃষক বাজারে যোগ দিন।",
  "auth.logout": "লগ আউট",
  "auth.email": "ইমেইল",
  "auth.password": "পাসওয়ার্ড",
  "auth.confirmPassword": "পাসওয়ার্ড নিশ্চিত করুন",
  "auth.fullName": "পূর্ণ নাম",
  "auth.phone": "ফোন নম্বর",
  "auth.district": "জেলা",
  "auth.selectDistrict": "আপনার জেলা নির্বাচন করুন",
  "auth.forgotPassword": "পাসওয়ার্ড ভুলে গেছেন?",
  "auth.rememberMe": "আমাকে মনে রাখুন",
  "auth.orContinueWith": "অথবা চালিয়ে যান",
  "auth.googleSignIn": "Google দিয়ে চালিয়ে যান",
  "auth.noAccount": "অ্যাকাউন্ট নেই?",
  "auth.haveAccount": "আগে থেকেই অ্যাকাউন্ট আছে?",
  "auth.loginAction": "সাইন ইন করুন",
  "auth.registerAction": "নিবন্ধন করুন",
  "auth.loginLink": "সাইন ইন করুন",
  "auth.registerLink": "নিবন্ধন করুন",
  "auth.role": "অ্যাকাউন্টের ধরন",
  "auth.role.buyer": "ক্রেতা",
  "auth.role.farmer": "চাষি",
  "auth.role.user": "ইউজার",
  "auth.role.operator": "অপারেটর",
  "auth.role.admin": "অ্যাডমিন",
  "auth.accountType": "অ্যাকাউন্টের ধরন",
  "auth.accountType.user": "ইউজার (ক্রেতা)",
  "auth.accountType.userDescription":
    "স্থানীয় খামার থেকে সরাসরি তাজা ফসল আগাম অর্ডার করুন।",
  "auth.accountType.operator": "অপারেটর (চাষি দল)",
  "auth.accountType.operatorDescription":
    "খামার বা চাষি দলের ফসল পরিচালনা ও বিক্রি করুন।",
  "auth.farmGroupName": "খামার / দলের নাম",
  "auth.farmGroupNamePlaceholder": "আপনার খামার বা চাষি দলের নাম লিখুন",
  "auth.farmGroupNameHelp": "অপারেটর (চাষি দল) অ্যাকাউন্টের জন্য আবশ্যক।",
  "auth.passwordHint":
    "কমপক্ষে ৬ অক্ষর, যার মধ্যে বড়হাতের ও ছোটহাতের অক্ষর থাকতে হবে।",
  "auth.termsLabel": "আমি শর্তাবলি ও নীতিমালায় সম্মত।",
  "auth.showPassword": "পাসওয়ার্ড দেখুন",
  "auth.hidePassword": "পাসওয়ার্ড লুকান",
  "auth.notice.forgot": "পাসওয়ার্ড পুনরুদ্ধার এখনো যুক্ত হয়নি।",
  "auth.error.login":
    "সাইন ইন করা যায়নি। অনুগ্রহ করে তথ্য যাচাই করে আবার চেষ্টা করুন।",
  "auth.error.register":
    "অ্যাকাউন্ট তৈরি করা যায়নি। অনুগ্রহ করে তথ্য যাচাই করে আবার চেষ্টা করুন।",
  "auth.error.google":
    "Google সাইন-ইন শুরু করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
  "auth.error.logout": "লগ আউট করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",

  "harvest.title": "ফসলের ব্যাচ",
  "harvest.subtitle":
    "স্থানীয় খামার থেকে সরাসরি তাজা, মৌসুমি ফসলের প্রি-অর্ডার দিন।",
  "harvest.searchPlaceholder": "ব্যাচের শিরোনাম বা ফসলের নাম দিয়ে খুঁজুন",
  "harvest.filters.category": "বিভাগ",
  "harvest.filters.district": "জেলা",
  "harvest.filters.allCategories": "সব বিভাগ",
  "harvest.filters.allDistricts": "সব জেলা",
  "harvest.filters.sort": "সাজান",
  "harvest.sort.default": "নতুন আগে",
  "harvest.sort.priceAsc": "দাম: কম থেকে বেশি",
  "harvest.sort.priceDesc": "দাম: বেশি থেকে কম",
  "harvest.sort.dateAsc": "ফসল তোলার তারিখ: আগে",
  "harvest.sort.dateDesc": "নতুন আগে",
  "harvest.filters.clear": "ফিল্টার মুছুন",
  "harvest.results.summary": "{{total}}টি ফসলের ব্যাচের মধ্যে {{from}}–{{to}} দেখানো হচ্ছে",
  "harvest.results.total": "{{total}}টি ফসলের ব্যাচ",
  "harvest.pagination.label": "ফসলের ব্যাচের পৃষ্ঠাকরণ",
  "harvest.pagination.previous": "আগের",
  "harvest.pagination.next": "পরবর্তী",
  "harvest.pagination.goToPage": "{{page}} নম্বর পৃষ্ঠায় যান",
  "harvest.pagination.pageOf": "{{totalPages}}টির মধ্যে {{page}} নম্বর পৃষ্ঠা",
  "harvest.pagination.morePages": "আরও পৃষ্ঠা",
  "harvest.empty.title": "কোনো ফসলের ব্যাচ পাওয়া যায়নি",
  "harvest.empty.description":
    "অন্য কোনো বিভাগ দেখুন বা নতুন ফসলের জন্য শীঘ্রই আবার দেখুন।",
  "harvest.preorder": "এখনই প্রি-অর্ডার করুন",
  "harvest.harvestedOn": "সম্ভাব্য ফসল তোলার সময়",
  "batch.details.title": "ব্যাচের বিবরণ",
  "batch.cropDetails": "ফসলের বিবরণ",
  "batch.category": "বিভাগ",
  "batch.farmer": "চাষি",
  "batch.operator": "অপারেটর",
  "batch.operatorInfo": "অপারেটরের তথ্য",
  "batch.farm": "খামার",
  "batch.pricePerKg": "প্রতি কেজির দাম",
  "batch.availableQuantity": "উপলব্ধ পরিমাণ",
  "batch.totalQuantity": "মোট পরিমাণ",
  "batch.quantity": "পরিমাণ (কেজি)",
  "batch.total": "মোট",
  "batch.preorderAction": "প্রি-অর্ডার নিশ্চিত করুন",
  "batch.description": "এই ফসল সম্পর্কে",
  "batch.noDescription": "এই ফসলের জন্য এখনো কোনো বিবরণ যোগ করা হয়নি।",
  "batch.minOrder": "সর্বনিম্ন অর্ডার",
  "batch.deliveryCharge": "ডেলিভারি চার্জ",
  "batch.notSpecified": "উল্লেখ করা হয়নি",
  "batch.backToList": "ফসলের ব্যাচে ফিরে যান",
  "batch.available": "উপলব্ধ",
  "batch.soldOut": "স্টক শেষ",
  "batch.availableOfTotal": "মোট {{total}}-এর মধ্যে {{available}} উপলব্ধ",
  "batch.preorderTitle": "এই ফসল প্রি-অর্ডার করুন",
  "batch.preorderSubtitle":
    "পরিমাণ বেছে নিলে আনুমানিক দাম দেখতে পাবেন।",
  "batch.decreaseQuantity": "পরিমাণ কমান",
  "batch.increaseQuantity": "পরিমাণ বাড়ান",
  "batch.availableUpTo": "সর্বোচ্চ {{max}}",
  "batch.minOrderHelp": "সর্বনিম্ন অর্ডার {{min}}।",
  "batch.quantityInvalidMin": "কমপক্ষে {{min}} লিখুন।",
  "batch.quantityInvalidMax": "মাত্র {{max}} উপলব্ধ।",
  "batch.orderSummary": "মূল্যের হিসাব",
  "batch.subtotal": "উপমোট",
  "batch.estimatedTotal": "আনুমানিক মোট",
  "batch.deliveryDetails": "ডেলিভারি বিবরণ",
  "batch.phone": "ফোন নম্বর",
  "batch.deliveryLater": "ডেলিভারি চার্জ পরে যোগ হবে।",
  "batch.preorderUnavailable":
    "অনলাইন প্রি-অর্ডার এখনো চালু হয়নি। শীঘ্রই আবার দেখুন।",
  "batch.orderCreating": "আপনার অর্ডার তৈরি হচ্ছে…",
  "batch.paymentInitiating": "পেমেন্ট শুরু করা হচ্ছে…",
  "batch.paymentRedirecting": "পেমেন্ট গেটওয়ে পাঠানো হচ্ছে…",
  "batch.verifyingPayment": "পেমেন্টের অবস্থা যাচাই করা হচ্ছে…",
  "batch.notFound.title": "ব্যাচ পাওয়া যায়নি",
  "batch.notFound.description":
    "এই ফসলের ব্যাচটি আর উপলব্ধ নাও থাকতে পারে।",

  "dashboard.user.title": "আমার ড্যাশবোর্ড",
  "dashboard.user.subtitle":
    "আপনার প্রি-অর্ডার ও ডেলিভারি দেখুন।",
  "dashboard.operator.title": "অপারেটর ড্যাশবোর্ড",
  "dashboard.operator.subtitle":
    "ফসলের ব্যাচ ও অর্ডার পরিচালনা করুন।",
  "dashboard.admin.title": "অ্যাডমিন ড্যাশবোর্ড",
  "dashboard.admin.subtitle":
    "ব্যবহারকারী, চাষি ও বাজারের কার্যক্রম তদারকি করুন।",
  "dashboard.profile": "প্রোফাইল",
  "dashboard.myOrders": "আমার প্রি-অর্ডার",
  "dashboard.harvests": "ফসল",
  "dashboard.orders": "অর্ডার",
  "dashboard.users": "ব্যবহারকারী",
  "dashboard.farmers": "চাষি",
  "dashboard.reports": "রিপোর্ট",
  "dashboard.settings": "সেটিংস",

  "profile.title": "প্রোফাইল",
  "profile.subtitle": "আপনার ব্যক্তিগত তথ্য পরিচালনা করুন।",
  "profile.personalInfo": "ব্যক্তিগত তথ্য",
  "profile.address": "ঠিকানা",
  "profile.district": "জেলা",
  "profile.upazila": "উপজেলা",
  "profile.village": "গ্রাম",
  "profile.saveChanges": "পরিবর্তন সংরক্ষণ করুন",
  "profile.saving": "সংরক্ষণ হচ্ছে...",
  "profile.saved": "প্রোফাইল সফলভাবে আপডেট হয়েছে।",
  "profile.image": "প্রোফাইল ছবি",
  "profile.selectImage": "ছবি নির্বাচন করুন",
  "profile.changeImage": "ছবি পরিবর্তন করুন",
  "profile.removeImage": "ছবি সরিয়ে ফেলুন",
  "profile.imageHint": "JPG, PNG, WebP বা GIF, ৫ মেগাবাইট পর্যন্ত",
  "profile.imageHelp": "আবার ছবি বেছে নিয়ে আপনার ছবি আপডেট করুন। ব্যাকএন্ড সার্ভারে ImgBB-তে আপলোড করে।",
  "profile.submitHint": "পরিবর্তন আপনার অ্যাকাউন্টে সংরক্ষিত হয়। আপলোড সফল হলে ছবি আপডেট হয়।",
  "profile.reset": "রিসেট",

  "forms.placeholders.name": "আপনার পূর্ণ নাম লিখুন",
  "forms.placeholders.email": "আপনার ইমেইল লিখুন",
  "forms.placeholders.password": "আপনার পাসওয়ার্ড লিখুন",
  "forms.placeholders.phone": "আপনার ফোন নম্বর লিখুন",
  "forms.placeholders.address": "আপনার ঠিকানা লিখুন",
  "forms.placeholders.search": "খুঁজুন…",
  "forms.placeholders.select": "একটি বিকল্প নির্বাচন করুন",
  "forms.placeholders.quantity": "কেজিতে পরিমাণ লিখুন",

  "validation.required": "এই ঘরটি পূরণ করা আবশ্যক।",
  "validation.email": "সঠিক ইমেইল ঠিকানা লিখুন।",
  "validation.phone": "সঠিক বাংলাদেশি ফোন নম্বর লিখুন।",
  "validation.passwordMin": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
  "validation.passwordCase":
    "পাসওয়ার্ডে অন্তত একটি বড়হাতের ও একটি ছোটহাতের অক্ষর থাকতে হবে।",
  "validation.passwordMatch": "পাসওয়ার্ড দুটি মিলছে না।",
  "validation.required.fullName": "আপনার পূর্ণ নাম লিখুন।",
  "validation.required.email": "আপনার ইমেইল ঠিকানা লিখুন।",
  "validation.required.password": "আপনার পাসওয়ার্ড লিখুন।",
  "validation.required.confirmPassword": "আপনার পাসওয়ার্ড নিশ্চিত করুন।",
  "validation.required.phone": "আপনার ফোন নম্বর লিখুন।",
  "validation.required.district": "আপনার জেলা নির্বাচন করুন।",
  "validation.required.farmGroupName": "আপনার খামার বা দলের নাম লিখুন।",
  "validation.required.terms":
    "চালিয়ে যেতে শর্তাবলি ও নীতিমালায় সম্মত হতে হবে।",
  "validation.quantityPositive": "পরিমাণ শূন্যের বেশি হতে হবে।",
  "validation.invalidInput":
    "অনুগ্রহ করে চিহ্নিত ঘরগুলো আবার যাচাই করুন।",

  "toast.success": "সফল হয়েছে",
  "toast.error": "কিছু একটা সমস্যা হয়েছে",
  "toast.saved": "পরিবর্তন সংরক্ষিত হয়েছে।",
  "toast.deleted": "আইটেমটি মুছে ফেলা হয়েছে।",
  "toast.preorderPlaced": "আপনার প্রি-অর্ডার সম্পন্ন হয়েছে।",
  "toast.loggedIn": "সফলভাবে লগ ইন করেছেন।",
  "toast.registered": "অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।",
  "toast.loggedOut": "সফলভাবে লগ আউট করেছেন।",
  "toast.networkError": "সংযোগ করা যাচ্ছে না। আবার চেষ্টা করুন।",
  "order.payment.success.title": "পেমেন্ট সফল হয়েছে",
  "order.payment.success.description":
    "আপনার পেমেন্ট নিশ্চিত করা হয়েছে। আপনার অর্ডার এখন প্রসেস করা হচ্ছে।",
  "order.payment.pending.title": "পেমেন্ট প্রসেস করা হচ্ছে",
  "order.payment.pending.description":
    "আপনার পেমেন্ট যাচাই করা হচ্ছে। শীঘ্রই আবার দেখুন।",
  "order.payment.failure.title": "পেমেন্ট ব্যর্থ হয়েছে",
  "order.payment.failure.description":
    "আপনার পেমেন্ট প্রসেস করা যায়নি। আবার চেষ্টা করুন।",
  "order.payment.cancel.title": "পেমেন্ট বাতিল করা হয়েছে",
  "order.payment.cancel.description":
    "আপনার পেমেন্ট বাতিল করা হয়েছে। কোনো টাকা কাটা হয়নি।",
  "order.payment.viewOrders": "আমার অর্ডার দেখুন",
  "order.payment.retry": "আবার চেষ্টা করুন",
  "order.payment.statusFailed": "পেমেন্ট ব্যর্থ হয়েছে",

  "aiAssistant.title": "হারভেস্ট সহায়ক",
  "aiAssistant.subtitle": "ফসল, কেটে আনা ফসলের batches, অর্ডার, ডেলিভারি এবং পেমেন্ট সম্পর্কে জিজ্ঞাসা করুন।",
  "aiAssistant.welcome":
    "হাই! আমি আপনার হারভেস্ট সহায়ক। উপলব্ধ ফসল, কেটে আনার batches, দাম, অর্ডার, ডেলিভারি বা পেমেন্ট সম্পর্কে জিজ্ঞাসা করুন, আমি আপনার জন্য সাহায্য করব।",
  "aiAssistant.placeholder": "আপনার প্রশ্ন লিখুন…",
  "aiAssistant.send": "পাঠান",
  "aiAssistant.sending": "পাঠানো হচ্ছে…",
  "aiAssistant.emptyTitle": "কোনো বার্তা নেই",
  "aiAssistant.emptyDescription":
    "হারভেস্ট সহায়কের সাথে কথা বলা শুরু করুন।",
  "aiAssistant.error": "উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন।",
  "aiAssistant.retry": "আবার চেষ্টা করুন",
  "aiAssistant.guestTitle": "চ্যাট করতে সাইন ইন করুন",
  "aiAssistant.guestDescription":
    "হারভেস্ট সহায়ক ব্যবহার করতে আপনার সাইন ইন থাকতে হবে।",
  "aiAssistant.signIn": "সাইন ইন",
}

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en,
  bn,
}

export function isLanguage(value: unknown): value is Language {
  return (
    typeof value === "string" &&
    (languages as readonly string[]).includes(value)
  )
}

export function translate(
  language: Language,
  key: TranslationKey,
  params?: TranslationParams
): string {
  const dictionary = translations[language] ?? translations[defaultLanguage]
  const fallback = translations[defaultLanguage]
  const rawKey = key as string

  const template =
    (dictionary as Record<string, string | undefined>)[rawKey] ??
    (fallback as Record<string, string | undefined>)[rawKey] ??
    rawKey

  if (!params) {
    return template
  }

  return template.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (match, name) => {
    const value = params[name as keyof TranslationParams]
    return value === undefined ? match : String(value)
  })
}

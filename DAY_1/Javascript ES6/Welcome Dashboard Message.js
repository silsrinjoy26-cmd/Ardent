// Solution utilizing Template Literals with multi-line layout and expression evaluation
const generateWelcomeMessage = (user) => {
    const { name, membershipTier, loyaltyPoints } = user;
    return `
        ===================================
        Welcome Back, ${name}!
        Tier: ${membershipTier.toUpperCase()}
        Status: ${loyaltyPoints >= 100 ? "🎉 Eligible for Free Shipping!" : "Keep shopping to earn rewards."}
        ===================================
    `;
};

console.log(generateWelcomeMessage({ name: "Sarah", membershipTier: "Gold", loyaltyPoints: 120 }));
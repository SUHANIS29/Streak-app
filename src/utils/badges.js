export const getBadge = (streak) => {
    if (streak >= 200) return "Diamond 💎";
    if (streak >= 100) return "Gold 🏆";
    if (streak >= 30) return "Silver 🥈";
    if (streak >= 7) return "Bronze 🥉";
    return "Beginner";
};

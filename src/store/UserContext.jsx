import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [userState, setUserState] = useState(() => {
    const saved = localStorage.getItem('storyverse_user');
    return saved ? JSON.parse(saved) : { xp: 0, level: 1, completedStories: 0, badges: [] };
  });

  useEffect(() => {
    localStorage.setItem('storyverse_user', JSON.stringify(userState));
  }, [userState]);

  const addXP = (amount) => {
    setUserState(prev => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 500) + 1; // Level up every 500 XP
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  const completeStory = () => {
    setUserState(prev => ({ ...prev, completedStories: prev.completedStories + 1 }));
    addXP(100);
  };

  return (
    <UserContext.Provider value={{ userState, addXP, completeStory }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);

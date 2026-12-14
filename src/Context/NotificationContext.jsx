
import React, {
    createContext,
    useContext,
    useState,
    useCallback,
} from "react";

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
    const [pendingNotification, setPendingNotification] = useState(null);

    const showBlockingNotification = useCallback((notification) => {
        if (!notification?.notification_id) return;

        setPendingNotification(notification);
    }, []);

    const closeBlockingNotification = useCallback(() => {
        setPendingNotification(null);
    }, []);

    return (
        <NotificationContext.Provider
            value={{
                pendingNotification,
                showBlockingNotification,
                closeBlockingNotification,
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
};

export const useGlobalNotification = () => {
    const context = useContext(NotificationContext);

    if (!context) {
        throw new Error(
            "useGlobalNotification must be used inside NotificationProvider"
        );
    }

    return context;
};

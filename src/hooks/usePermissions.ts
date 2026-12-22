import { useAuth } from "./useAuth";
export function usePermissions() {
  const { permissions } = useAuth();
  return { can: (key: string) => permissions.includes(key) };
}

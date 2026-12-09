import { toast } from '@ui-sdk/web/toast';

export const copyTextWithToast = async (
  text: string,
  successMessage = '已复制到剪贴板',
): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMessage);
    return true;
  } catch {
    toast.error('复制失败，请手动选中复制');
    return false;
  }
};

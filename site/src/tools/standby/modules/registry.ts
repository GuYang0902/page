/**
 * 模块注册表：新增模块只需写一个文件并在这里登记，
 * 配置页的添加下拉与表单会自动出现。
 */
import type { StandbyModule } from '../types';
import clock from './clock';
import photos from './photos';
import weather from './weather';
import calendar from './calendar';
import countdown from './countdown';
import quote from './quote';

export const MODULES: StandbyModule[] = [clock, photos, weather, calendar, countdown, quote];

const MAP = new Map(MODULES.map((m) => [m.id, m]));

export function getModule(id: string): StandbyModule | undefined {
  return MAP.get(id);
}

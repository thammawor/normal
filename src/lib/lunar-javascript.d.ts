declare module 'lunar-javascript' {
	export class Solar {
		static fromYmd(year: number, month: number, day: number): Solar;
		static fromYmdHms(year: number, month: number, day: number, hour: number, minute: number, second: number): Solar;
		getYear(): number;
		getMonth(): number;
		getDay(): number;
		getHour(): number;
		getMinute(): number;
		getSecond(): number;
		getWeek(): number;
		getJulianDay(): number;
		isLeapYear(): boolean;
		getLunar(): Lunar;
		toYmd(): string;
		toYmdHms(): string;
	}

	export class Lunar {
		getYear(): number;
		getMonth(): number;
		getDay(): number;
		getHour(): number;
		getMinute(): number;
		getSecond(): number;
		getYearGan(): string;
		getYearZhi(): string;
		getMonthGan(): string;
		getMonthZhi(): string;
		getDayGan(): string;
		getDayZhi(): string;
		getTimeGan(): string;
		getTimeZhi(): string;
		getYearNaYin(): string;
		getMonthNaYin(): string;
		getDayNaYin(): string;
		getTimeNaYin(): string;
		getYearShengXiao(): string;
		getMonthShengXiao(): string;
		getDayShengXiao(): string;
		getTimeShengXiao(): string;
		getJieQi(): string | null;
		getJieQiList(): string[];
		getYi(): string[];
		getJi(): string[];
		getSolar(): Solar;
		toFullString(): string;
		toString(): string;
	}
}

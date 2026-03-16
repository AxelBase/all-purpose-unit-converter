const conversionData = {
	Length: {
		units: ['Millimeter', 'Centimeter', 'Meter', 'Kilometer', 'Inch', 'Foot', 'Yard', 'Mile'],
		toBase: {
			'Millimeter': 0.001,
			'Centimeter': 0.01,
			'Meter': 1,
			'Kilometer': 1000,
			'Inch': 0.0254,
			'Foot': 0.3048,
			'Yard': 0.9144,
			'Mile': 1609.344
		}
	},
	Mass: {
		units: ['Milligram', 'Gram', 'Kilogram', 'Ounce', 'Pound', 'Tonne'],
		toBase: {
			'Milligram': 0.000001,
			'Gram': 0.001,
			'Kilogram': 1,
			'Ounce': 0.028349523125,
			'Pound': 0.45359237,
			'Tonne': 1000
		}
	},
	Temperature: {
		units: ['Celsius', 'Fahrenheit', 'Kelvin']
	},
	Volume: {
		units: ['Milliliter', 'Liter', 'US Fluid Ounce', 'US Cup', 'US Pint', 'US Quart', 'US Gallon'],
		toBase: {
			'Milliliter': 0.001,
			'Liter': 1,
			'US Fluid Ounce': 0.0295735295625,
			'US Cup': 0.2365882365,
			'US Pint': 0.473176473,
			'US Quart': 0.946352946,
			'US Gallon': 3.785411784
		}
	},
	Area: {
		units: ['Square Millimeter', 'Square Centimeter', 'Square Meter', 'Square Kilometer', 'Square Inch', 'Square Foot', 'Acre', 'Hectare'],
		toBase: {
			'Square Millimeter': 0.000001,
			'Square Centimeter': 0.0001,
			'Square Meter': 1,
			'Square Kilometer': 1000000,
			'Square Inch': 0.00064516,
			'Square Foot': 0.09290304,
			'Acre': 4046.8564224,
			'Hectare': 10000
		}
	},
	Speed: {
		units: ['Meters per Second', 'Kilometers per Hour', 'Miles per Hour', 'Knots'],
		toBase: {
			'Meters per Second': 1,
			'Kilometers per Hour': 0.2777777777777778,
			'Miles per Hour': 0.44704,
			'Knots': 0.5144444444444445
		}
	}
};

export const categories = Object.keys(conversionData);

export function getUnits(category) {
	return conversionData[category]?.units || [];
}

function convertTemperature(value, fromUnit, toUnit) {
	let celsius = value;
	if (fromUnit === 'Fahrenheit') celsius = (value - 32) * 5 / 9;
	if (fromUnit === 'Kelvin') celsius = value - 273.15;

	if (toUnit === 'Celsius') return celsius;
	if (toUnit === 'Fahrenheit') return celsius * 9 / 5 + 32;
	if (toUnit === 'Kelvin') return celsius + 273.15;
	return NaN;
}

export function convert(value, fromUnit, toUnit, category) {
	const num = typeof value === 'number' ? value : parseFloat(value);
	if (isNaN(num) || !fromUnit || !toUnit) return NaN;

	if (category === 'Temperature') {
		return convertTemperature(num, fromUnit, toUnit);
	}

	const cat = conversionData[category];
	if (!cat || !cat.toBase) return NaN;

	const fFactor = cat.toBase[fromUnit];
	const tFactor = cat.toBase[toUnit];
	if (typeof fFactor !== 'number' || typeof tFactor !== 'number') return NaN;

	return num * fFactor / tFactor;
}

export function getPrecision(fromUnit, toUnit, category) {
	if (category === 'Temperature') return 6;

	const cat = conversionData[category];
	if (!cat || !cat.toBase) return 6;

	const fFactor = cat.toBase[fromUnit] || 1;
	const tFactor = cat.toBase[toUnit] || 1;
	const effective = fFactor / tFactor;

	let str = Math.abs(effective).toFixed(20).replace(/0+$/, '');
	const parts = str.split('.');
	const decPlaces = parts[1] ? parts[1].length : 0;
	return Math.max(6, decPlaces + 1);
}
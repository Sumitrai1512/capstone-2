export const testEnvironment = 'jsdom';
export const setupFilesAfterEnv = ['<rootDir>/src/setupTests.js'];
export const moduleNameMapper = {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(gif|ttf|eot|svg|png|jpg|jpeg)$': '<rootDir>/src/tests/__mocks__/fileMock.js'
};
export const transform = {
    '^.+\\.(js|jsx)$': 'babel-jest',
};
export const moduleFileExtensions = ['js', 'jsx'];
export const collectCoverageFrom = [
    'src/components/**/*.{js,jsx}',
    'src/pages/**/*.{js,jsx}',
    '!src/components/**/*.test.{js,jsx}',
    '!src/pages/**/*.test.{js,jsx}',
    '!src/tests/**/*',
    '!src/main.jsx',
    '!src/App.jsx',
    '!src/**/*.css'
];
export const coverageThreshold = {
    global: {
        branches: 80,
        functions: 80,
        lines: 80,
        statements: 80
    }
};
export const testMatch = [
    '<rootDir>/src/tests/**/*.{test,spec}.{js,jsx}'
];
export const coverageDirectory = 'coverage';
export const coverageReporters = ['text', 'lcov', 'html', 'json-summary'];
export const testPathIgnorePatterns = [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/'
];
export const setupFiles = ['<rootDir>/jest.setup.js'];
import { render } from '@testing-library/react';

import OrgUiCore from './ui-core';

describe('OrgUiCore', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrgUiCore />);
    expect(baseElement).toBeTruthy();
  });
});

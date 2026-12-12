// @vitest-environment-options {"url":"http://127.0.0.1:4177/noetom-local.html"}
import React from 'react';
import {afterEach,beforeEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,cleanup,within} from '@testing-library/react';
vi.mock('../components/AutonomousTranslationPanel',()=>({AutonomousTranslationPanel:()=> <div data-testid="translation-panel">Traduzione</div>}));
vi.mock('../components/TranslationMemoryPanel',()=>({TranslationMemoryPanel:()=> <div data-testid="memory-panel">Risorse</div>}));
vi.mock('../components/LocalOperationsPanel',()=>({LocalOperationsPanel:({request}:{request?:{tab:string}})=> <div data-testid="work-panel">{request?.tab}</div>}));
vi.mock('../components/LocalAssistantPanel',()=>({LocalAssistantPanel:({request}:{request?:{mode:string}})=> <div data-testid="assistant-panel">{request?.mode}</div>}));
import {App} from '../noetomLocal';
describe('NoeTom approved dashboard',()=>{
 beforeEach(()=>{localStorage.clear();vi.spyOn(window,'scrollTo').mockImplementation(()=>{});});
 afterEach(()=>{cleanup();vi.restoreAllMocks();});
 it('renders six actionable illustrated cards and the tutorial',()=>{
  const {container}=render(<App/>);
  expect(screen.getByText('Cosa vuoi fare oggi?')).toBeTruthy();
  expect(container.querySelectorAll('.nt-service')).toHaveLength(6);
  expect(container.querySelectorAll('.nt-service-art svg')).toHaveLength(6);
  expect(screen.getByText('Guida rapida / Tutorial')).toBeTruthy();
 });
 it('routes translation, writing, review, clients and assistant to existing panels',()=>{
  const {container}=render(<App/>);
  const card=(index:number)=>fireEvent.click(container.querySelectorAll<HTMLButtonElement>('.nt-service')[index]);
  const home=()=>fireEvent.click(within(screen.getByRole('navigation',{name:'Navigazione principale'})).getByText('Oggi'));
  card(0);expect(screen.getByTestId('translation-panel').closest('.nt-page')?.hasAttribute('hidden')).toBe(false);home();
  card(1);expect(screen.getByTestId('assistant-panel').textContent).toBe('reply');home();
  card(2);expect(screen.getByTestId('assistant-panel').textContent).toBe('write');home();
  card(3);expect(screen.getByTestId('assistant-panel').textContent).toBe('revise');home();
  card(4);expect(screen.getByTestId('work-panel').textContent).toBe('clients');home();
  card(5);expect(screen.getByTestId('assistant-panel').textContent).toBe('racconta');
 });
 it('opens the actual step-by-step guide',()=>{
  render(<App/>);fireEvent.click(screen.getByText('Apri il tutorial'));
  expect(screen.getByText('PASSO 1 DI 4')).toBeTruthy();
  fireEvent.click(screen.getByText('Avanti'));expect(screen.getByText('PASSO 2 DI 4')).toBeTruthy();
 });
});

import { createElement } from 'react';
import { Button as RootButton, type ButtonProps } from '@eduarda.camilo/design-system';
import { Button } from '@eduarda.camilo/design-system/button';
import { Modal } from '@eduarda.camilo/design-system/modal';
import { RichTextEditor } from '@eduarda.camilo/design-system/rich-text-editor';
import { Icon } from '@eduarda.camilo/design-system/icon';
import { Theme } from '@eduarda.camilo/design-system/theme';
import { Button as ReactButton } from '@eduarda.camilo/design-system/react';
import { DsPreset, createDsPreset } from '@eduarda.camilo/design-system/primevue';

const props: ButtonProps = { size: 'md', startIcon: 'save' };
createElement(RootButton, props, 'Salvar');
createElement(Button, props, 'Salvar');
createElement(Modal, { title: 'Exemplo' });
createElement(RichTextEditor, { label: 'Descrição' });
createElement(Icon, { name: 'save' });
createElement(Theme, { mode: 'dark' });
// @ts-expect-error Uma variante inválida deve continuar sendo rejeitada.
createElement(Button, { variant: 'inexistente' });
createElement(ReactButton, props, 'Salvar');
createDsPreset({ variant: 'habilita' });
void DsPreset;

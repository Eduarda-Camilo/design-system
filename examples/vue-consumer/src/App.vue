<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { usePreset } from '@primeuix/themes';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import Checkbox from 'primevue/checkbox';
import ToggleSwitch from 'primevue/toggleswitch';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import Breadcrumb from 'primevue/breadcrumb';
import Tag from 'primevue/tag';
import Message from 'primevue/message';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Dialog from 'primevue/dialog';
import Toast from 'primevue/toast';
import ConfirmDialog from 'primevue/confirmdialog';
import { DsPreset, DsHabilitaPreset } from '@eduarda.camilo/design-system/primevue';

const mode = ref<'light' | 'dark'>('light');
const variant = ref<'default' | 'habilita'>('default');
watch(mode, (value) => (document.documentElement.dataset.theme = value), { immediate: true });
// Troca de preset em tempo de execução (o preset inicial vem do app.use(PrimeVue, ...) em main.ts).
watch(variant, (value) => usePreset(value === 'habilita' ? DsHabilitaPreset : DsPreset));

const toast = useToast();
const confirm = useConfirm();
const dialog = ref(false);
const checked = ref(true);
const on = ref(true);
const city = ref(null);
const cities = [{ name: 'São Paulo' }, { name: 'Brasília' }, { name: 'Recife' }];
const home = { icon: 'ms ms-home' };
const crumbs = [{ label: 'Cursos' }, { label: 'Tecnologia' }, { label: 'Desenvolvimento' }];
const rows = reactive([
  { id: 1, nome: 'Ana Souza', area: 'Tecnologia', status: 'Ativo' },
  { id: 2, nome: 'Bruno Lima', area: 'Saúde', status: 'Pendente' },
  { id: 3, nome: 'Carla Dias', area: 'Indústria', status: 'Ativo' },
]);
const selection = ref([rows[0]]);

function notify(severity: 'success' | 'info' | 'warn' | 'error') {
  toast.add({ severity, summary: 'Título da notificação', detail: 'Descrição curta da mensagem.', life: 4000 });
}
function ask() {
  confirm.require({
    header: 'Excluir registro?',
    message: 'Esta ação não pode ser desfeita.',
    icon: 'ms ms-warning',
    acceptLabel: 'Excluir',
    rejectLabel: 'Cancelar',
    rejectProps: { outlined: true },
  });
}
</script>

<template>
  <main class="page">
    <header class="bar">
      <h1>DS no Vue + PrimeVue</h1>
      <div class="row">
        <Button id="toggle-mode" :label="mode === 'light' ? 'Tema escuro' : 'Tema claro'" size="small" outlined @click="mode = mode === 'light' ? 'dark' : 'light'" />
        <Button id="toggle-variant" :label="variant === 'default' ? 'Variante Habilita' : 'Variante padrão'" size="small" outlined @click="variant = variant === 'default' ? 'habilita' : 'default'" />
      </div>
    </header>

    <Breadcrumb :home="home" :model="crumbs" />

    <section>
      <h2>Botões</h2>
      <div class="row">
        <Button id="btn-primary" label="Salvar" icon="ms ms-save" />
        <Button label="Outlined" icon="ms ms-add" outlined />
        <Button label="Texto" text />
        <Button label="Sucesso" severity="success" />
        <Button label="Info" severity="info" />
        <Button label="Aviso" severity="warn" />
        <Button label="Excluir" severity="danger" icon="ms ms-delete" />
        <Button label="Pequeno" size="small" />
        <Button label="Grande" size="large" />
        <Button icon="ms ms-search" aria-label="Buscar" />
        <Button label="Desabilitado" disabled />
      </div>
    </section>

    <section>
      <h2>Campos</h2>
      <div class="row">
        <InputText placeholder="Texto" />
        <InputText placeholder="Inválido" invalid />
        <InputText placeholder="Desabilitado" disabled />
        <Select v-model="city" :options="cities" optionLabel="name" placeholder="Cidade" class="w">
          <template #dropdownicon><span class="ms ms-keyboard-arrow-down" /></template>
        </Select>
        <Checkbox v-model="checked" binary>
          <template #icon><span class="ms ms-check" style="font-size: 1.1em" /></template>
        </Checkbox>
        <ToggleSwitch v-model="on" />
        <Tag value="Tag" />
        <Tag value="Sucesso" severity="success" />
        <Tag value="Perigo" severity="danger" />
      </div>
    </section>

    <section>
      <h2>Tabs e mensagens</h2>
      <Tabs value="0">
        <TabList>
          <Tab value="0">Geral</Tab>
          <Tab value="1">Turmas</Tab>
          <Tab value="2">Histórico</Tab>
        </TabList>
      </Tabs>
      <div class="col">
        <Message severity="info">Mensagem informativa</Message>
        <Message severity="success">Operação concluída</Message>
        <Message severity="warn">Atenção ao prazo</Message>
        <Message severity="error">Algo deu errado</Message>
      </div>
    </section>

    <section>
      <h2>Tabela</h2>
      <DataTable v-model:selection="selection" :value="rows" dataKey="id" selectionMode="multiple">
        <Column selectionMode="multiple" headerStyle="width: 3rem" />
        <Column field="nome" header="Nome" sortable />
        <Column field="area" header="Área" />
        <Column field="status" header="Status" />
      </DataTable>
    </section>

    <section>
      <h2>Overlays</h2>
      <div class="row">
        <Button id="open-dialog" label="Abrir diálogo" outlined @click="dialog = true" />
        <Button id="open-confirm" label="Confirmar exclusão" severity="danger" outlined @click="ask" />
        <Button label="Toast sucesso" severity="success" outlined @click="notify('success')" />
        <Button id="toast-info" label="Toast info" severity="info" outlined @click="notify('info')" />
        <Button label="Toast aviso" severity="warn" outlined @click="notify('warn')" />
        <Button label="Toast erro" severity="danger" outlined @click="notify('error')" />
      </div>
    </section>

    <Dialog v-model:visible="dialog" modal header="Exemplo de diálogo" :style="{ width: '617px' }">
      <p>Conteúdo do diálogo com o visual do DS.</p>
      <template #footer>
        <Button label="Cancelar" outlined @click="dialog = false" />
        <Button label="Salvar" @click="dialog = false" />
      </template>
    </Dialog>
    <Toast />
    <ConfirmDialog />
  </main>
</template>

<style>
body { margin: 0; background: var(--Background-Neutral-Neutral-50); color: var(--Text-Neutral-Neutral-900); font-family: var(--Family-Plain), sans-serif; }
.page { max-width: 1040px; margin: 0 auto; padding: 24px; display: flex; flex-direction: column; gap: 24px; }
.bar { display: flex; justify-content: space-between; align-items: center; }
h1 { margin: 0; font-size: var(--Headline-XXL-Size); line-height: var(--Headline-XXL-Line); }
h2 { margin: 0 0 12px; font-size: var(--Title-L-Size); line-height: var(--Title-L-Line); }
.row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.col { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
.w { width: 14rem; }
</style>

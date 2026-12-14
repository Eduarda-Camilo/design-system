<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useToast } from 'primevue/usetoast';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import Checkbox from 'primevue/checkbox';
import ToggleSwitch from 'primevue/toggleswitch';
import Tag from 'primevue/tag';
import Breadcrumb from 'primevue/breadcrumb';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import Dialog from 'primevue/dialog';
import Toast from 'primevue/toast';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';

const toast = useToast();
const on = ref(true);
const off = ref(false);
const open = ref(true);
const city = ref(null);
const crumbs = [{ label: 'Cursos' }, { label: 'Tecnologia' }, { label: 'Desenvolvimento' }];
const rows = [
  { nome: 'Ana Souza', area: 'Tecnologia' },
  { nome: 'Bruno Lima', area: 'Saúde' },
];
onMounted(() => {
  toast.add({ severity: 'info', summary: 'Título', detail: 'Descrição curta da mensagem.' });
  toast.add({ severity: 'error', summary: 'Título', detail: 'Descrição curta da mensagem.' });
});
</script>

<template>
  <div class="wrap">
    <div class="g">
      <Button label="Salvar" size="large" data-p="btn-filled-lg" />
      <Button label="Salvar" data-p="btn-filled-md" />
      <Button label="Salvar" size="small" data-p="btn-filled-sm" />
      <Button label="Salvar" class="p-button-xs" data-p="btn-filled-xs" />
      <Button label="Salvar" data-p="btn-outline-md" outlined />
      <Button label="Salvar" data-p="btn-subtle-md" text />
      <Button label="Salvar" data-p="btn-disabled-md" disabled />
    </div>
    <div class="g">
      <div style="width: 280px"><InputText data-p="input-lg" size="large" placeholder="Texto" aria-label="Texto" fluid /></div>
      <div style="width: 280px"><InputText data-p="input-md" placeholder="Texto" aria-label="Texto" fluid /></div>
      <div style="width: 280px"><InputText data-p="input-sm" size="small" placeholder="Texto" aria-label="Texto" fluid /></div>
      <div style="width: 280px"><InputText data-p="input-error" placeholder="Texto" aria-label="Erro" invalid fluid /></div>
      <div style="width: 280px"><Select v-model="city" data-p="select-lg" size="large" :options="['Cidade A']" placeholder="Cidade" fluid /></div>
      <div style="width: 280px"><Select v-model="city" data-p="select-md" :options="['Cidade A']" placeholder="Cidade" fluid /></div>
      <div style="width: 280px"><Select v-model="city" data-p="select-sm" size="small" :options="['Cidade A']" placeholder="Cidade" fluid /></div>
      <div data-p="checkbox"><Checkbox v-model="on" binary aria-label="Marcado" /></div>
      <div data-p="checkbox-off"><Checkbox v-model="off" binary aria-label="Desmarcado" /></div>
      <div data-p="toggle"><ToggleSwitch v-model="on" aria-label="Toggle" /></div>
      <Tag value="Sucesso" severity="success" data-p="tag-success" />
      <Tag value="Neutro" severity="secondary" data-p="tag-neutral" />
    </div>
    <div class="g"><Breadcrumb :model="crumbs" data-p="breadcrumb" /></div>
    <div class="g" style="width: 400px">
      <Tabs value="0" data-p="tabs"><TabList><Tab value="0">Geral</Tab><Tab value="1">Turmas</Tab></TabList></Tabs>
    </div>
    <div data-p="holo" style="width: 480px">
      <div class="holo holo--notebook holo--static" style="height: 120px">
        <div v-for="scene in 4" :key="scene" :class="`holo__scene holo__scene--${scene}`" aria-hidden="true"><span v-for="n in 6" :key="n" :class="`holo__blob holo__blob--${n}`" /></div>
      </div>
    </div>
    <div data-p="holo-soft" style="width: 480px">
      <div class="holo holo--notebook holo--static holo--soft" style="height: 120px">
        <div v-for="scene in 4" :key="scene" :class="`holo__scene holo__scene--${scene}`" aria-hidden="true"><span v-for="n in 6" :key="n" :class="`holo__blob holo__blob--${n}`" /></div>
      </div>
    </div>
    <div style="width: 640px">
      <DataTable :value="rows" data-p="table"><Column field="nome" header="Nome" /><Column field="area" header="Área" /></DataTable>
    </div>
    <Dialog v-model:visible="open" header="Título" :modal="false" :closable="true" :style="{ width: '617px' }" data-p="dialog">
      <p style="margin: 0">Conteúdo</p>
      <template #footer><Button label="Cancelar" outlined /><Button label="Salvar" /></template>
    </Dialog>
    <Toast />
  </div>
</template>

<style>
body { margin: 0; }
.wrap { padding: 24px; background: var(--p-content-background); }
.g { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-bottom: 24px; }
</style>

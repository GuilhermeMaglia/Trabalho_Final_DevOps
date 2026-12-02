#!/bin/bash

echo "=== Atualizando o sistema (Rocky Linux 9) ==="
sudo dnf update -y

echo "=== Instalando utilitários básicos e repositório EPEL ==="
sudo dnf install -y epel-release
sudo dnf install -y git python3 python3-pip sshpass

echo "=== Instalando o Ansible ==="
sudo dnf install -y ansible

echo "=== Gerando par de chaves SSH para o usuário vagrant ==="
if [ ! -f /home/vagrant/.ssh/id_rsa ]; then
  sudo -u vagrant ssh-keygen -t rsa -b 2048 -N "" -f /home/vagrant/.ssh/id_rsa
  echo "Chave SSH gerada com sucesso!"
fi

echo "=== Verificando a versão do Ansible instalada ==="
ansible --version

echo "=== Provisionamento do Control Node concluído com sucesso! ==="
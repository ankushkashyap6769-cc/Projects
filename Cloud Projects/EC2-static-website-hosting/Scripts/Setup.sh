#!/usr/bin/bash

sudo apt update

sudo apt upgrade -y

sudo apt install -y apache2

sudo systemctl enable apache2

systemctl start apache2
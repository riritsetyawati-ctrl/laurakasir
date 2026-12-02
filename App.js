import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  StatusBar,
  ScrollView
} from 'react-native';

// =====================================
// DATA PRODUK
// =====================================

const products = [
  {
    id: '1',
    name: 'Keripik Pisang',
    price: 15000,
    description: 'Keripik pisang renyah dan gurih.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400'
  },
  {
    id: '2',
    name: 'Keripik Singkong',
    price: 12000,
    description: 'Keripik singkong pilihan.',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2aa7b9a3?w=400'
  },
  {
    id: '3',
    name: 'Kopi Bubuk',
    price: 20000,
    description: 'Kopi bubuk lokal berkualitas.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'
  },
  {
    id: '4',
    name: 'Kue Kering',
    price: 25000,
    description: 'Kue kering renyah dan manis.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400'
  },
  {
    id: '5',
    name: 'Brownies',
    price: 18000,
    description: 'Brownies cokelat lembut.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400'
  },
  {
    id: '6',
    name: 'Sambal UMKM',
    price: 15000,
    description: 'Sambal lokal pedas dan nikmat.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400'
  }
];

// =====================================
// APLIKASI UTAMA
// =====================================

export default function App() {

  const [screen, setScreen] = useState('login');

  const [users, setUsers] = useState([
    {
      name: 'Admin',
      email: 'admin@gmail.com',
      password: 'admin123',
      role: 'Admin'
    },
    {
      name: 'User',
      email: 'user@gmail.com',
      password: 'user123',
      role: 'User'
    }
  ]);

  const [currentUser, setCurrentUser] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');

  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // =====================================
  // FORMAT RUPIAH
  // =====================================

  const rupiah = (number) =>
    'Rp ' + number.toLocaleString('id-ID');

  // =====================================
  // REGISTER
  // =====================================

  const register = () => {

    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Peringatan', 'Semua kolom harus diisi.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Peringatan', 'Password minimal 6 karakter.');
      return;
    }

    const existing = users.find(
      item => item.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existing) {
      Alert.alert('Peringatan', 'Email sudah terdaftar.');
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role
    };

    setUsers(old => [...old, newUser]);

    setName('');
    setEmail('');
    setPassword('');
    setRole('User');

    Alert.alert(
      'Berhasil',
      'Pendaftaran berhasil. Silakan login.',
      [
        {
          text: 'OK',
          onPress: () => setScreen('login')
        }
      ]
    );
  };

  // =====================================
  // LOGIN - ROUTING DIPERBAIKI
  // =====================================

  const login = () => {

    if (!email.trim() || !password) {
      Alert.alert('Peringatan', 'Masukkan email dan password.');
      return;
    }

    const account = users.find(
      item =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!account) {
      Alert.alert('Login Gagal', 'Email atau password salah.');
      return;
    }

    // SIMPAN PENGGUNA
    setCurrentUser(account);

    // KOSONGKAN FORM LOGIN
    setEmail('');
    setPassword('');
    setSearch('');
    setCart([]);

    // ROUTING BERDASARKAN ROLE
    if (account.role === 'Admin') {

      setScreen('admin');

    } else {

      setScreen('user');

    }

  };

  // =====================================
  // LOGOUT
  // =====================================

  const logout = () => {

    Alert.alert(
      'Konfirmasi Logout',
      'Apakah kamu yakin ingin keluar?',
      [
        {
          text: 'Batal',
          style: 'cancel'
        },
        {
          text: 'Keluar',
          onPress: () => {
            setCurrentUser(null);
            setCart([]);
            setSearch('');
            setSelectedProduct(null);
            setScreen('login');
          }
        }
      ]
    );

  };

  // =====================================
  // KEMBALI KE DASHBOARD SESUAI ROLE
  // =====================================

  const backToDashboard = () => {

    if (currentUser?.role === 'Admin') {
      setScreen('admin');
    } else {
      setScreen('user');
    }

  };

  // =====================================
  // KERANJANG
  // =====================================

  const addToCart = (product) => {

    setCart(oldCart => {

      const existing = oldCart.find(
        item => item.id === product.id
      );

      if (existing) {

        return oldCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }

      return [
        ...oldCart,
        { ...product, quantity: 1 }
      ];

    });

  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // =====================================
  // PEMBAYARAN
  // =====================================

  const checkout = () => {

    if (cart.length === 0) {
      Alert.alert('Keranjang Kosong', 'Silakan pilih produk terlebih dahulu.');
      return;
    }

    Alert.alert(
      'Pembayaran Berhasil',
      `Total pembayaran: ${rupiah(totalPrice)}`,
      [
        {
          text: 'OK',
          onPress: () => setCart([])
        }
      ]
    );

  };

  // =====================================
  // PENCARIAN
  // =====================================

  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // =====================================
  // KOMPONEN KARTU PRODUK
  // =====================================

  const renderProduct = ({ item }) => (

    <View style={styles.productCard}>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          setSelectedProduct(item);
          setModalVisible(true);
        }}
      >

        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
          resizeMode="cover"
        />

        <Text style={styles.productName}>
          {item.name}
        </Text>

      </TouchableOpacity>

      <Text style={styles.productPrice}>
        {rupiah(item.price)}
      </Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => addToCart(item)}
      >

        <Text style={styles.addButtonText}>
          + Tambah
        </Text>

      </TouchableOpacity>

    </View>

  );

  // =====================================
  // HALAMAN LOGIN
  // =====================================

  if (screen === 'login') {

    return (

      <SafeAreaView style={styles.authContainer}>

        <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

        <View style={styles.authHeader}>

          <Text style={styles.logo}>🛒</Text>

          <Text style={styles.authTitle}>
            SmartKasir
          </Text>

          <Text style={styles.authSubtitle}>
            Kasir Digital UMKM
          </Text>

        </View>

        <View style={styles.authCard}>

          <Text style={styles.cardTitle}>
            Selamat Datang!
          </Text>

          <Text style={styles.cardSubtitle}>
            Silakan login ke akun Anda
          </Text>

          <Text style={styles.inputLabel}>Email</Text>

          <TextInput
            style={styles.authInput}
            placeholder="Masukkan email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>Password</Text>

          <TextInput
            style={styles.authInput}
            placeholder="Masukkan password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={login}
          >

            <Text style={styles.primaryButtonText}>
              LOGIN
            </Text>

          </TouchableOpacity>

          <View style={styles.authSwitch}>

            <Text style={styles.switchText}>
              Belum punya akun?
            </Text>

            <TouchableOpacity
              onPress={() => setScreen('register')}
            >

              <Text style={styles.linkText}>
                {' '}Daftar Sekarang
              </Text>

            </TouchableOpacity>

          </View>

          <View style={styles.demoBox}>

            <Text style={styles.demoTitle}>
              Akun Demo
            </Text>

            <Text style={styles.demoText}>
              Admin: admin@gmail.com
            </Text>

            <Text style={styles.demoText}>
              Password: admin123
            </Text>

            <Text style={styles.demoText}>
              User: user@gmail.com
            </Text>

            <Text style={styles.demoText}>
              Password: user123
            </Text>

          </View>

        </View>

      </SafeAreaView>

    );

  }

  // =====================================
  // HALAMAN REGISTER
  // =====================================

  if (screen === 'register') {

    return (

      <SafeAreaView style={styles.authContainer}>

        <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

        <ScrollView contentContainerStyle={styles.registerScroll}>

          <View style={styles.authHeader}>

            <Text style={styles.logo}>🛒</Text>

            <Text style={styles.authTitle}>
              Buat Akun
            </Text>

            <Text style={styles.authSubtitle}>
              Daftar SmartKasir
            </Text>

          </View>

          <View style={styles.authCard}>

            <Text style={styles.cardTitle}>
              Registrasi Pengguna
            </Text>

            <Text style={styles.inputLabel}>Nama Lengkap</Text>

            <TextInput
              style={styles.authInput}
              placeholder="Masukkan nama"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.inputLabel}>Email</Text>

            <TextInput
              style={styles.authInput}
              placeholder="Masukkan email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.inputLabel}>Password</Text>

            <TextInput
              style={styles.authInput}
              placeholder="Minimal 6 karakter"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Text style={styles.inputLabel}>Pilih Role</Text>

            <View style={styles.roleContainer}>

              {['Admin', 'User'].map(item => (

                <TouchableOpacity
                  key={item}
                  style={[
                    styles.roleButton,
                    role === item && styles.roleSelected
                  ]}
                  onPress={() => setRole(item)}
                >

                  <Text style={[
                    styles.roleText,
                    role === item && styles.roleTextSelected
                  ]}>
                    {item}
                  </Text>

                </TouchableOpacity>

              ))}

            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={register}
            >

              <Text style={styles.primaryButtonText}>
                DAFTAR
              </Text>

            </TouchableOpacity>

            <View style={styles.authSwitch}>

              <Text style={styles.switchText}>
                Sudah punya akun?
              </Text>

              <TouchableOpacity onPress={() => setScreen('login')}>

                <Text style={styles.linkText}>
                  {' '}Login
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </ScrollView>

      </SafeAreaView>

    );

  }

  // =====================================
  // DASHBOARD ADMIN
  // =====================================

  if (screen === 'admin') {

    return (

      <SafeAreaView style={styles.container}>

        <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

        <ScrollView showsVerticalScrollIndicator={false}>

          <View style={styles.header}>

            <View>

              <Text style={styles.storeName}>
                SmartKasir
              </Text>

              <Text style={styles.storeSubtitle}>
                Dashboard Administrator
              </Text>

            </View>

            <TouchableOpacity onPress={logout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

          </View>

          <View style={styles.dashboardContent}>

            <Text style={styles.welcomeTitle}>
              Halo, {currentUser?.name}!
            </Text>

            <Text style={styles.welcomeSubtitle}>
              Selamat datang di Dashboard Admin.
            </Text>

            <Text style={styles.dashboardSectionTitle}>
              Ringkasan Data
            </Text>

            <View style={styles.statsGrid}>

              <View style={styles.statsCard}>
                <Text style={styles.statsIcon}>📦</Text>
                <Text style={styles.statsNumber}>{products.length}</Text>
                <Text style={styles.statsLabel}>Total Produk</Text>
              </View>

              <View style={styles.statsCard}>
                <Text style={styles.statsIcon}>👥</Text>
                <Text style={styles.statsNumber}>{users.length}</Text>
                <Text style={styles.statsLabel}>Total Pengguna</Text>
              </View>

              <View style={styles.statsCard}>
                <Text style={styles.statsIcon}>🛒</Text>
                <Text style={styles.statsNumber}>{totalItems}</Text>
                <Text style={styles.statsLabel}>Item Keranjang</Text>
              </View>

              <View style={styles.statsCard}>
                <Text style={styles.statsIcon}>💰</Text>
                <Text style={styles.statsNumberSmall}>
                  {rupiah(totalPrice)}
                </Text>
                <Text style={styles.statsLabel}>Total Keranjang</Text>
              </View>

            </View>

            <Text style={styles.dashboardSectionTitle}>
              Menu Administrator
            </Text>

            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => setScreen('kasir')}
            >

              <Text style={styles.menuIcon}>🛍️</Text>

              <View style={styles.menuInfo}>
                <Text style={styles.menuTitle}>Halaman Kasir</Text>
                <Text style={styles.menuDescription}>
                  Lihat produk dan lakukan transaksi.
                </Text>
              </View>

              <Text style={styles.menuArrow}>→</Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => setScreen('produk')}
            >

              <Text style={styles.menuIcon}>📋</Text>

              <View style={styles.menuInfo}>
                <Text style={styles.menuTitle}>Kelola Produk</Text>
                <Text style={styles.menuDescription}>
                  Lihat daftar produk UMKM.
                </Text>
              </View>

              <Text style={styles.menuArrow}>→</Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => setScreen('pengguna')}
            >

              <Text style={styles.menuIcon}>👤</Text>

              <View style={styles.menuInfo}>
                <Text style={styles.menuTitle}>Data Pengguna</Text>
                <Text style={styles.menuDescription}>
                  Lihat daftar akun terdaftar.
                </Text>
              </View>

              <Text style={styles.menuArrow}>→</Text>

            </TouchableOpacity>

            <Text style={styles.dashboardSectionTitle}>
              Produk Terdaftar
            </Text>

            {products.map(item => (

              <View key={item.id} style={styles.adminProductRow}>

                <Image
                  source={{ uri: item.image }}
                  style={styles.adminProductImage}
                />

                <View style={styles.adminProductInfo}>
                  <Text style={styles.adminProductName}>
                    {item.name}
                  </Text>

                  <Text style={styles.adminProductPrice}>
                    {rupiah(item.price)}
                  </Text>
                </View>

              </View>

            ))}

          </View>

        </ScrollView>

      </SafeAreaView>

    );

  }

  // =====================================
  // DASHBOARD USER
  // =====================================

  if (screen === 'user') {

    return (

      <SafeAreaView style={styles.container}>

        <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

        <View style={styles.header}>

          <View>
            <Text style={styles.storeName}>SmartKasir</Text>
            <Text style={styles.storeSubtitle}>Dashboard Pengguna</Text>
          </View>

          <TouchableOpacity onPress={logout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.dashboardContent}
        >

          <View style={styles.userWelcomeCard}>

            <Text style={styles.userWelcomeTitle}>
              Halo, {currentUser?.name}!
            </Text>

            <Text style={styles.userWelcomeText}>
              Selamat datang di SmartKasir. Temukan produk UMKM favoritmu.
            </Text>

            <TouchableOpacity
              style={styles.userBrowseButton}
              onPress={() => setScreen('kasir')}
            >

              <Text style={styles.userBrowseText}>
                Mulai Belanja →
              </Text>

            </TouchableOpacity>

          </View>

          <Text style={styles.dashboardSectionTitle}>
            Informasi Produk
          </Text>

          <View style={styles.userInfoCard}>

            <Text style={styles.userInfoNumber}>
              {products.length}
            </Text>

            <Text style={styles.userInfoLabel}>
              Produk tersedia
            </Text>

          </View>

          <Text style={styles.dashboardSectionTitle}>
            Produk Pilihan
          </Text>

          {products.slice(0, 3).map(item => (

            <TouchableOpacity
              key={item.id}
              style={styles.adminProductRow}
              onPress={() => {
                setSelectedProduct(item);
                setModalVisible(true);
              }}
            >

              <Image
                source={{ uri: item.image }}
                style={styles.adminProductImage}
              />

              <View style={styles.adminProductInfo}>
                <Text style={styles.adminProductName}>
                  {item.name}
                </Text>

                <Text style={styles.adminProductPrice}>
                  {rupiah(item.price)}
                </Text>
              </View>

              <Text style={styles.menuArrow}>→</Text>

            </TouchableOpacity>

          ))}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setScreen('kasir')}
          >

            <Text style={styles.primaryButtonText}>
              Lihat Semua Produk
            </Text>

          </TouchableOpacity>

        </ScrollView>

      </SafeAreaView>

    );

  }

  // =====================================
  // HALAMAN DAFTAR PRODUK ADMIN
  // =====================================

  if (screen === 'produk') {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.storeName}>Daftar Produk</Text>
          <TouchableOpacity onPress={backToDashboard}>
            <Text style={styles.logoutText}>Kembali</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={products}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.dashboardContent}
          renderItem={({ item }) => (

            <View style={styles.adminProductRow}>

              <Image
                source={{ uri: item.image }}
                style={styles.adminProductImage}
              />

              <View style={styles.adminProductInfo}>
                <Text style={styles.adminProductName}>{item.name}</Text>
                <Text style={styles.adminProductPrice}>
                  {rupiah(item.price)}
                </Text>
              </View>

            </View>

          )}
        />

      </SafeAreaView>

    );

  }

  // =====================================
  // HALAMAN DATA PENGGUNA ADMIN
  // =====================================

  if (screen === 'pengguna') {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.storeName}>Data Pengguna</Text>
          <TouchableOpacity onPress={backToDashboard}>
            <Text style={styles.logoutText}>Kembali</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.dashboardContent}>

          {users.map((item, index) => (

            <View key={index} style={styles.userRow}>

              <Text style={styles.menuIcon}>👤</Text>

              <View style={styles.menuInfo}>
                <Text style={styles.menuTitle}>{item.name}</Text>
                <Text style={styles.menuDescription}>{item.email}</Text>
                <Text style={styles.adminProductPrice}>
                  Role: {item.role}
                </Text>
              </View>

            </View>

          ))}

        </ScrollView>

      </SafeAreaView>

    );

  }

  // =====================================
  // HALAMAN KASIR
  // =====================================

  if (screen === 'kasir') {

    return (

      <SafeAreaView style={styles.container}>

        <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

        <View style={styles.header}>

          <View>
            <Text style={styles.storeName}>SmartKasir</Text>
            <Text style={styles.storeSubtitle}>
              Halo, {currentUser?.name} ({currentUser?.role})
            </Text>
          </View>

          <TouchableOpacity onPress={backToDashboard}>
            <Text style={styles.logoutText}>Kembali</Text>
          </TouchableOpacity>

        </View>

        <View style={styles.searchContainer}>

          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Cari produk..."
            value={search}
            onChangeText={setSearch}
          />

        </View>

        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>Daftar Produk</Text>

          <Text style={styles.productCount}>
            {filteredProducts.length} Produk
          </Text>

        </View>

        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={item => item.id}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productList}
          columnWrapperStyle={styles.productRow}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Produk tidak ditemukan.
            </Text>
          }
        />

        <View style={styles.footer}>

          <View style={styles.totalContainer}>

            <View>
              <Text style={styles.totalLabel}>Total Item</Text>
              <Text style={styles.totalValue}>{totalItems} Item</Text>
            </View>

            <View style={styles.priceContainer}>
              <Text style={styles.totalLabel}>Total Harga</Text>
              <Text style={styles.totalPrice}>
                {rupiah(totalPrice)}
              </Text>
            </View>

          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={checkout}
          >

            <Text style={styles.checkoutText}>
              Bayar Sekarang →
            </Text>

          </TouchableOpacity>

        </View>

        {/* MODAL DETAIL PRODUK */}

        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >

          <View style={styles.modalBackground}>

            <View style={styles.modalContent}>

              <TouchableOpacity
                style={styles.closeContainer}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>

              {selectedProduct && (

                <>

                  <Image
                    source={{ uri: selectedProduct.image }}
                    style={styles.detailImage}
                  />

                  <Text style={styles.detailName}>
                    {selectedProduct.name}
                  </Text>

                  <Text style={styles.detailPrice}>
                    {rupiah(selectedProduct.price)}
                  </Text>

                  <Text style={styles.descriptionText}>
                    {selectedProduct.description}
                  </Text>

                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => {
                      addToCart(selectedProduct);
                      setModalVisible(false);
                      Alert.alert('Berhasil', 'Produk masuk keranjang.');
                    }}
                  >

                    <Text style={styles.primaryButtonText}>
                      + Tambah ke Keranjang
                    </Text>

                  </TouchableOpacity>

                </>

              )}

            </View>

          </View>

        </Modal>

      </SafeAreaView>

    );

  }

  // HALAMAN CADANGAN
  return (

    <SafeAreaView style={styles.container}>

      <Text>Halaman tidak ditemukan.</Text>

      <TouchableOpacity onPress={() => setScreen('login')}>
        <Text>Kembali ke Login</Text>
      </TouchableOpacity>

    </SafeAreaView>

  );

}

// =====================================
// STYLE APLIKASI
// =====================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB'
  },

  authContainer: {
    flex: 1,
    backgroundColor: '#F5F7FB'
  },

  registerScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 20
  },

  authHeader: {
    backgroundColor: '#2563EB',
    alignItems: 'center',
    paddingVertical: 35
  },

  logo: {
    fontSize: 48
  },

  authTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8
  },

  authSubtitle: {
    color: '#DBEAFE',
    fontSize: 15,
    marginTop: 5
  },

  authCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 22,
    borderRadius: 16,
    elevation: 4
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  cardSubtitle: {
    color: '#64748B',
    marginTop: 6,
    marginBottom: 18
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 14,
    marginBottom: 7
  },

  authInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    backgroundColor: '#FFFFFF'
  },

  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 22,
    minHeight: 50,
    justifyContent: 'center'
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  },

  authSwitch: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20
  },

  switchText: {
    color: '#64748B'
  },

  linkText: {
    color: '#2563EB',
    fontWeight: 'bold'
  },

  demoBox: {
    backgroundColor: '#EFF6FF',
    padding: 12,
    borderRadius: 10,
    marginTop: 22
  },

  demoTitle: {
    fontWeight: 'bold',
    color: '#1D4ED8',
    marginBottom: 5
  },

  demoText: {
    color: '#475569',
    fontSize: 12,
    marginTop: 3
  },

  roleContainer: {
    flexDirection: 'row',
    gap: 10
  },

  roleButton: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center'
  },

  roleSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB'
  },

  roleText: {
    color: '#475569',
    fontWeight: 'bold'
  },

  roleTextSelected: {
    color: '#FFFFFF'
  },

  // HEADER

  header: {
    backgroundColor: '#2563EB',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  storeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },

  storeSubtitle: {
    color: '#DBEAFE',
    marginTop: 4
  },

  logoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14
  },

  // SEARCH

  searchContainer: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14
  },

  searchIcon: {
    fontSize: 18
  },

  searchInput: {
    flex: 1,
    padding: 14
  },

  // PRODUK

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  productCount: {
    color: '#64748B'
  },

  productList: {
    paddingHorizontal: 16,
    paddingBottom: 12
  },

  productRow: {
    justifyContent: 'space-between'
  },

  productCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
    elevation: 3
  },

  productImage: {
    width: '100%',
    height: 115,
    borderRadius: 10,
    backgroundColor: '#E2E8F0'
  },

  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 10
  },

  productPrice: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 5
  },

  addButton: {
    backgroundColor: '#2563EB',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
    minHeight: 44,
    justifyContent: 'center'
  },

  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 30
  },

  // FOOTER

  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    elevation: 10
  },

  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14
  },

  totalLabel: {
    color: '#64748B',
    fontSize: 12
  },

  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
    color: '#1E293B'
  },

  priceContainer: {
    alignItems: 'flex-end'
  },

  totalPrice: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 4
  },

  checkoutButton: {
    backgroundColor: '#16A34A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center'
  },

  checkoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },

  // DASHBOARD

  dashboardContent: {
    padding: 18,
    paddingBottom: 30
  },

  welcomeTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  welcomeSubtitle: {
    color: '#64748B',
    marginTop: 6,
    marginBottom: 20
  },

  dashboardSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 22,
    marginBottom: 14
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  statsCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2
  },

  statsIcon: {
    fontSize: 25,
    marginBottom: 10
  },

  statsNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2563EB'
  },

  statsNumberSmall: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2563EB'
  },

  statsLabel: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2
  },

  menuIcon: {
    fontSize: 27,
    marginRight: 14
  },

  menuInfo: {
    flex: 1
  },

  menuTitle: {
    fontWeight: 'bold',
    color: '#1E293B',
    fontSize: 15
  },

  menuDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4
  },

  menuArrow: {
    fontSize: 22,
    color: '#2563EB'
  },

  adminProductRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2
  },

  adminProductImage: {
    width: 60,
    height: 60,
    borderRadius: 9,
    backgroundColor: '#E2E8F0'
  },

  adminProductInfo: {
    flex: 1,
    marginLeft: 12
  },

  adminProductName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  adminProductPrice: {
    fontSize: 13,
    color: '#2563EB',
    marginTop: 5,
    fontWeight: 'bold'
  },

  userWelcomeCard: {
    backgroundColor: '#2563EB',
    padding: 22,
    borderRadius: 16
  },

  userWelcomeTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold'
  },

  userWelcomeText: {
    color: '#DBEAFE',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10
  },

  userBrowseButton: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 9,
    alignSelf: 'flex-start',
    marginTop: 18
  },

  userBrowseText: {
    color: '#2563EB',
    fontWeight: 'bold'
  },

  userInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    elevation: 2
  },

  userInfoNumber: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2563EB'
  },

  userInfoLabel: {
    color: '#64748B',
    marginTop: 5
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12
  },

  // MODAL

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20
  },

  closeContainer: {
    alignItems: 'flex-end',
    marginBottom: 10
  },

  closeButton: {
    fontSize: 23,
    color: '#64748B'
  },

  detailImage: {
    width: '100%',
    height: 180,
    borderRadius: 12
  },

  detailName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 15
  },

  detailPrice: {
    fontSize: 20,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 8
  },

  descriptionText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 15,
    lineHeight: 22
  }

});
